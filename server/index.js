"use strict";
/* Luxury Rental Iceland — service inquiry API.
   Guests send a service inquiry, then talk with the partner (and LRI) in a private portal thread.
   Partners and LRI sign in server-side (PBKDF2 hashes, httpOnly session cookie or bearer token).
   Price offers live inside the thread. Email is notification-only and switched off by default. */
const http = require("http");
const crypto = require("crypto");
const { Pool } = require("pg");

const PORT = process.env.PORT || 10000;
const SITE = (process.env.SITE_URL || "https://luxuryrentaliceland.is").replace(/\/$/, "");
const ORIGINS = (process.env.ALLOWED_ORIGINS || "https://luxuryrentaliceland.is,https://www.luxuryrentaliceland.is,https://luxuryrentaliceland.onrender.com").split(",").map(s => s.trim()).filter(Boolean);
// NOTIFY_MODE: "off" (default, log only), "test" (only to NOTIFY_TEST_TO), "live" (real recipients).
const NOTIFY_MODE = process.env.NOTIFY_MODE || "off";
const NOTIFY_TEST_TO = process.env.NOTIFY_TEST_TO || "";
const NOTIFY_FROM = process.env.NOTIFY_FROM || "";
const RESEND_API_KEY = process.env.RESEND_API_KEY || "";
const SESSION_HOURS = 12;

let USERS = {};
try { USERS = JSON.parse(process.env.USERS_JSON || "{}"); } catch (e) { console.error("USERS_JSON invalid"); }
const PARTNER_EMAILS = (() => { try { return JSON.parse(process.env.PARTNER_EMAILS_JSON || "{}"); } catch (e) { return {}; } })();

const CATEGORIES = ["chef", "helicopter", "tour", "boat", "driver", "flight", "other"];
// Default routing of a new inquiry to a service partner by category (LRI can reassign).
const ROUTING = (() => { try { return JSON.parse(process.env.ROUTING_JSON || ""); } catch (e) { return { chef: "partner-04", boat: "partner-05", driver: "partner-06" }; } })();
const COMMISSION = { refundable: 10, nonrefundable: 8, nonrefundable_package: 7, hidden_iceland: 5 };
const CANCEL_PRESETS = { flexible: { freeDays: 1, lateFee: 100, noShowFee: 100 }, moderate: { freeDays: 14, lateFee: 50, noShowFee: 100 }, strict: { freeDays: 30, lateFee: 100, noShowFee: 100 } };

const pool = new Pool({ connectionString: process.env.DATABASE_URL, ssl: process.env.DATABASE_URL && !/localhost|127\.0\.0\.1/.test(process.env.DATABASE_URL) && !/@dpg-[^.]+\//.test(process.env.DATABASE_URL) ? { rejectUnauthorized: false } : false, max: 4 });
const q = (text, params) => pool.query(text, params);

async function migrate() {
  await q(`
    CREATE TABLE IF NOT EXISTS sessions (token_hash text PRIMARY KEY, username text NOT NULL, expires_at timestamptz NOT NULL);
    CREATE TABLE IF NOT EXISTS inquiries (
      id serial PRIMARY KEY, ref text UNIQUE NOT NULL, created_at timestamptz NOT NULL DEFAULT now(), updated_at timestamptz NOT NULL DEFAULT now(),
      status text NOT NULL DEFAULT 'new', category text NOT NULL, service text, partner text,
      name text NOT NULL, email text NOT NULL, phone text, date_from date, date_to date, time_pref text, guests int, message text,
      lang text NOT NULL DEFAULT 'en', guest_token text UNIQUE NOT NULL, is_test boolean NOT NULL DEFAULT false, ip_hash text);
    CREATE TABLE IF NOT EXISTS offers (
      id serial PRIMARY KEY, inquiry_id int NOT NULL REFERENCES inquiries(id) ON DELETE CASCADE, created_at timestamptz NOT NULL DEFAULT now(), updated_at timestamptz NOT NULL DEFAULT now(),
      status text NOT NULL DEFAULT 'draft', data jsonb NOT NULL, totals jsonb NOT NULL, created_by text);
    CREATE TABLE IF NOT EXISTS messages (
      id serial PRIMARY KEY, inquiry_id int NOT NULL REFERENCES inquiries(id) ON DELETE CASCADE, created_at timestamptz NOT NULL DEFAULT now(),
      author_role text NOT NULL, author text, kind text NOT NULL DEFAULT 'text', body text, offer_id int REFERENCES offers(id) ON DELETE SET NULL,
      read_by_guest boolean NOT NULL DEFAULT false, read_by_partner boolean NOT NULL DEFAULT false);
    CREATE TABLE IF NOT EXISTS notifications (
      id serial PRIMARY KEY, created_at timestamptz NOT NULL DEFAULT now(), inquiry_id int REFERENCES inquiries(id) ON DELETE CASCADE,
      to_role text NOT NULL, to_address text, link text, subject text, mode text NOT NULL, delivered boolean NOT NULL DEFAULT false, note text);
    CREATE SEQUENCE IF NOT EXISTS inquiry_ref_seq START 1001;
    CREATE TABLE IF NOT EXISTS guests (guest_id text PRIMARY KEY, email text UNIQUE NOT NULL, salt text NOT NULL, hash text NOT NULL, iterations int NOT NULL, created_at timestamptz NOT NULL DEFAULT now());
    CREATE TABLE IF NOT EXISTS guest_codes (id serial PRIMARY KEY, guest_id text NOT NULL REFERENCES guests(guest_id) ON DELETE CASCADE, code_hash text NOT NULL, kind text NOT NULL, expires_at timestamptz NOT NULL, used boolean NOT NULL DEFAULT false, tries int NOT NULL DEFAULT 0);
    ALTER TABLE inquiries ADD COLUMN IF NOT EXISTS guest_id text;
    ALTER TABLE sessions ADD COLUMN IF NOT EXISTS kind text NOT NULL DEFAULT 'staff';
  `);
}

/* ---------- helpers ---------- */
const sha = s => crypto.createHash("sha256").update(s).digest("hex");
const rid = (n = 24) => crypto.randomBytes(n).toString("base64url");
function send(res, code, obj, headers) { res.writeHead(code, Object.assign({ "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" }, headers || {})); res.end(JSON.stringify(obj)); }
function clientIp(req) { return String(req.headers["x-forwarded-for"] || req.socket.remoteAddress || "").split(",")[0].trim(); }
function readBody(req, limit = 64 * 1024) {
  return new Promise((resolve, reject) => {
    let size = 0; const chunks = [];
    req.on("data", c => { size += c.length; if (size > limit) { reject(Object.assign(new Error("too large"), { status: 413 })); req.destroy(); } else chunks.push(c); });
    req.on("end", () => { const raw = Buffer.concat(chunks).toString("utf8"); if (!raw) return resolve({}); try { resolve(JSON.parse(raw)); } catch (e) { reject(Object.assign(new Error("bad json"), { status: 400 })); } });
    req.on("error", reject);
  });
}
const str = (v, max) => (v == null ? "" : String(v)).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, "").trim().slice(0, max);
const isEmail = s => /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]{2,}$/.test(s) && s.length <= 200;
const isDate = s => /^\d{4}-\d{2}-\d{2}$/.test(s) && !isNaN(Date.parse(s));

/* Rate limit: fixed window per key, in memory. */
const buckets = new Map();
function limited(key, max, windowMs) {
  const now = Date.now(); let b = buckets.get(key);
  if (!b || b.reset < now) { b = { n: 0, reset: now + windowMs }; buckets.set(key, b); }
  b.n++; return b.n > max;
}
setInterval(() => { const now = Date.now(); for (const [k, b] of buckets) if (b.reset < now) buckets.delete(k); }, 60000).unref();

/* ---------- auth ---------- */
function verifyPassword(username, password) {
  const u = USERS[username];
  const ref = u || Object.values(USERS)[0];
  if (!ref) return false;
  const bits = crypto.pbkdf2Sync(String(password), Buffer.from(ref.salt, "base64"), ref.iterations || 150000, 32, "sha256");
  const want = Buffer.from(ref.hash, "base64");
  return !!u && want.length === bits.length && crypto.timingSafeEqual(bits, want);
}
function cookieOf(req, name) { const m = String(req.headers.cookie || "").match(new RegExp("(?:^|; )" + name + "=([^;]+)")); return m ? m[1] : null; }
async function sessionUser(req) {
  let tok = cookieOf(req, "lri_sid");
  const h = String(req.headers.authorization || "");
  if (!tok && h.startsWith("Bearer ")) tok = h.slice(7).trim();
  if (!tok || tok.length > 100) return null;
  const r = await q("SELECT username FROM sessions WHERE token_hash=$1 AND expires_at>now() AND kind='staff'", [sha(tok)]);
  if (!r.rows[0] || !USERS[r.rows[0].username]) return null;
  const name = r.rows[0].username;
  return { username: name, role: USERS[name].role || "partner", type: USERS[name].type || "service", label: USERS[name].label || name };
}
const sidCookie = (v, maxAge) => "lri_sid=" + v + "; Path=/; HttpOnly; Secure; SameSite=None; Max-Age=" + maxAge;

/* ---------- money ---------- */
function computeTotals(d) {
  const lines = (Array.isArray(d.lines) ? d.lines : []).slice(0, 30).map(l => ({ label: str(l.label, 160), qty: Math.max(0, Number(l.qty) || 0), unit: str(l.unit, 20), rate: Math.max(0, Math.round(Number(l.rate) || 0)) }));
  lines.forEach(l => { l.amount = Math.round(l.qty * l.rate); });
  const subtotal = lines.reduce((a, l) => a + l.amount, 0);
  let discount = 0;
  if (d.discountType === "percent") discount = Math.round(subtotal * Math.min(100, Math.max(0, Number(d.discountValue) || 0)) / 100);
  else if (d.discountType === "fixed") discount = Math.min(subtotal, Math.max(0, Math.round(Number(d.discountValue) || 0)));
  const total = subtotal - discount;
  const vatRate = [0, 11, 24].includes(Number(d.vatRate)) ? Number(d.vatRate) : 11;
  const vatIncluded = Math.round(total * vatRate / (100 + vatRate));
  const bookingType = COMMISSION[d.bookingType] != null && d.bookingType !== "hidden_iceland" ? d.bookingType : "refundable";
  const commissionPct = d.hiddenIceland ? COMMISSION.hidden_iceland : COMMISSION[bookingType];
  const commission = Math.round(total * commissionPct / 100);
  const fx = { EUR: Number(d.fxEUR) > 0 ? Number(d.fxEUR) : 145, USD: Number(d.fxUSD) > 0 ? Number(d.fxUSD) : 138 };
  const showCurrency = ["EUR", "USD"].includes(d.showCurrency) ? d.showCurrency : "";
  return { lines, subtotal, discount, total, vatRate, vatIncluded, bookingType, commissionPct, commission, partnerPayout: total - commission, showCurrency, fxRate: showCurrency ? fx[showCurrency] : null, totalForeign: showCurrency ? Math.round(total / fx[showCurrency] * 100) / 100 : null };
}
function cleanOfferData(d) {
  d = d || {};
  return {
    title: str(d.title, 160), intro: str(d.intro, 2000), lang: d.lang === "is" ? "is" : "en",
    lines: (Array.isArray(d.lines) ? d.lines : []).slice(0, 30).map(l => ({ label: str(l.label, 160), qty: Number(l.qty) || 0, unit: str(l.unit, 20), rate: Number(l.rate) || 0 })),
    discountType: ["percent", "fixed"].includes(d.discountType) ? d.discountType : "none", discountValue: Number(d.discountValue) || 0, discountLabel: str(d.discountLabel, 120),
    vatRate: Number(d.vatRate), vatNote: str(d.vatNote, 400),
    bookingType: ["refundable", "nonrefundable", "nonrefundable_package"].includes(d.bookingType) ? d.bookingType : "refundable",
    hiddenIceland: !!d.hiddenIceland,
    showCurrency: ["EUR", "USD"].includes(d.showCurrency) ? d.showCurrency : "", fxEUR: Number(d.fxEUR) || 145, fxUSD: Number(d.fxUSD) || 138,
    validUntil: isDate(d.validUntil) ? d.validUntil : "", cancelPreset: CANCEL_PRESETS[d.cancelPreset] ? d.cancelPreset : "moderate", cancelNote: str(d.cancelNote, 600),
    payLink: str(d.payLink, 400), serviceDate: isDate(d.serviceDate) ? d.serviceDate : "", serviceTime: str(d.serviceTime, 40)
  };
}

/* ---------- notifications (no message content ever leaves the portal) ---------- */
function notifyText(role, lang, link, ref) {
  if (lang === "is") return { subject: "Ný skilaboð í fyrirspurn " + ref + " — Luxury Rental Iceland", text: "Halló,\n\nÞú átt ný skilaboð í fyrirspurn " + ref + " hjá Luxury Rental Iceland.\nOpnaðu þau hér: " + link + "\n\nAf öryggisástæðum eru skilaboðin sjálf aðeins aðgengileg í gáttinni.\n\nLuxury Rental Iceland" };
  return { subject: "New message on inquiry " + ref + " — Luxury Rental Iceland", text: "Hello,\n\nYou have a new message on inquiry " + ref + " at Luxury Rental Iceland.\nOpen it here: " + link + "\n\nFor your privacy, the message itself is only shown inside the portal.\n\nLuxury Rental Iceland" };
}
async function notify(inq, toRole) {
  const isGuest = toRole === "guest";
  const link = isGuest ? SITE + "/thread.html#t=" + inq.guest_token : SITE + "/partner/inbox.html#" + inq.id;
  const real = isGuest ? inq.email : (toRole === "partner" ? PARTNER_EMAILS[inq.partner] : PARTNER_EMAILS.admin) || "";
  const lang = isGuest ? inq.lang : "en";
  const m = notifyText(toRole, lang, link, inq.ref);
  return deliver(inq.id, toRole, real, m.subject, m.text, link);
  let to = "", mode = NOTIFY_MODE, delivered = false, note = "";
  if (NOTIFY_MODE === "live") to = real;
  else if (NOTIFY_MODE === "test") to = NOTIFY_TEST_TO;
  if (mode === "off") note = "sending switched off (NOTIFY_MODE=off)";
  else if (!to) note = "no recipient address";
  else if (!RESEND_API_KEY || !NOTIFY_FROM) note = "no email provider configured";
  else {
    try {
      const r = await fetch("https://api.resend.com/emails", { method: "POST", headers: { Authorization: "Bearer " + RESEND_API_KEY, "Content-Type": "application/json" }, body: JSON.stringify({ from: NOTIFY_FROM, to: [to], subject: m.subject, text: m.text }) });
      delivered = r.ok; note = r.ok ? "sent" : "provider error " + r.status;
    } catch (e) { note = "provider error"; }
  }
  await q("INSERT INTO notifications (inquiry_id,to_role,to_address,link,subject,mode,delivered,note) VALUES ($1,$2,$3,$4,$5,$6,$7,$8)", [inq.id, toRole, mode === "off" ? null : to || null, link, m.subject, mode, delivered, note]);
}

/* ---------- guest accounts ---------- */
const GUEST_ITER = 150000;
function hashPw(pw) { const salt = crypto.randomBytes(16); return { salt: salt.toString("base64"), hash: crypto.pbkdf2Sync(pw, salt, GUEST_ITER, 32, "sha256").toString("base64"), iterations: GUEST_ITER }; }
function checkPw(row, pw) { const ref = row || { salt: "AAAAAAAAAAAAAAAAAAAAAA==", hash: "", iterations: GUEST_ITER }; const bits = crypto.pbkdf2Sync(String(pw), Buffer.from(ref.salt, "base64"), ref.iterations, 32, "sha256"); const want = Buffer.from(ref.hash, "base64"); return !!row && want.length === bits.length && crypto.timingSafeEqual(bits, want); }
function newGuestId() { const a = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"; let o = "G-"; const b = crypto.randomBytes(8); for (let i = 0; i < 8; i++) o += a[b[i] % a.length]; return o; }
// Returns { guestId, password|null }. A new account gets a strong random password (shown only in the guest's welcome email).
async function ensureGuest(email) {
  const ex = await q("SELECT guest_id FROM guests WHERE email=$1", [email]);
  if (ex.rows[0]) return { guestId: ex.rows[0].guest_id, password: null };
  const password = rid(15);
  const h = hashPw(password);
  for (let i = 0; i < 5; i++) {
    const id = newGuestId();
    const r = await q("INSERT INTO guests (guest_id,email,salt,hash,iterations) VALUES ($1,$2,$3,$4,$5) ON CONFLICT DO NOTHING RETURNING guest_id", [id, email, h.salt, h.hash, h.iterations]);
    if (r.rows[0]) return { guestId: id, password };
  }
  throw new Error("guest id");
}
async function guestSession(req) {
  const h = String(req.headers.authorization || ""); let tok = cookieOf(req, "lri_gsid");
  if (!tok && h.startsWith("Bearer ")) tok = h.slice(7).trim();
  if (!tok || tok.length > 100) return null;
  const r = await q("SELECT username FROM sessions WHERE token_hash=$1 AND expires_at>now() AND kind='guest'", [sha(tok)]);
  return r.rows[0] ? r.rows[0].username : null;
}
async function startGuestSession(guestId) {
  const tok = rid(32);
  await q("INSERT INTO sessions (token_hash,username,expires_at,kind) VALUES ($1,$2,now()+interval '12 hours','guest')", [sha(tok), guestId]);
  return tok;
}
// Email-only messages to the guest (welcome login, one-time code). Content is the login itself, never thread content.
async function emailGuest(inqId, email, lang, kind, vars) {
  const portal = SITE + "/guest/";
  let subject, text;
  if (kind === "welcome") {
    subject = lang === "is" ? "Gestagáttin þín — Luxury Rental Iceland" : "Your guest portal — Luxury Rental Iceland";
    text = lang === "is" ? "Halló,\n\nTakk fyrir fyrirspurnina " + vars.ref + ". Svör og verðtilboð birtast í gestagáttinni þinni.\n\nGestanúmer: " + vars.guestId + "\nLykilorð: " + vars.password + "\nInnskráning: " + portal + "\n\nÞú getur líka skráð þig inn með netfanginu þínu og einnota kóða, eða opnað þráðinn beint: " + vars.link + "\n\nLuxury Rental Iceland"
      : "Hello,\n\nThank you for inquiry " + vars.ref + ". Replies and price offers will appear in your guest portal.\n\nGuest ID: " + vars.guestId + "\nPassword: " + vars.password + "\nSign in: " + portal + "\n\nYou can also sign in with your email and a one-time code, or open your thread directly: " + vars.link + "\n\nLuxury Rental Iceland";
  } else {
    subject = lang === "is" ? "Innskráningarkóði — Luxury Rental Iceland" : "Your sign-in code — Luxury Rental Iceland";
    text = lang === "is" ? "Innskráningarkóðinn þinn er " + vars.code + ". Hann gildir í 10 mínútur.\nEða smelltu hér: " + vars.magic + "\n\nLuxury Rental Iceland" : "Your sign-in code is " + vars.code + ". It is valid for 10 minutes.\nOr sign in with this link: " + vars.magic + "\n\nLuxury Rental Iceland";
  }
  await deliver(inqId, "guest", email, subject, text);
}
async function deliver(inqId, toRole, real, subject, text, link) {
  let to = "", delivered = false, note = "";
  if (NOTIFY_MODE === "live") to = real || ""; else if (NOTIFY_MODE === "test") to = NOTIFY_TEST_TO;
  if (NOTIFY_MODE === "off") note = "sending switched off (NOTIFY_MODE=off)";
  else if (!to) note = "no recipient address";
  else if (!RESEND_API_KEY || !NOTIFY_FROM) note = "no email provider configured";
  else {
    try { const r = await fetch("https://api.resend.com/emails", { method: "POST", headers: { Authorization: "Bearer " + RESEND_API_KEY, "Content-Type": "application/json" }, body: JSON.stringify({ from: NOTIFY_FROM, to: [to], subject, text }) }); delivered = r.ok; note = r.ok ? "sent" : "provider error " + r.status; } catch (e) { note = "provider error"; }
  }
  await q("INSERT INTO notifications (inquiry_id,to_role,to_address,link,subject,mode,delivered,note) VALUES ($1,$2,$3,$4,$5,$6,$7,$8)", [inqId, toRole, NOTIFY_MODE === "off" ? null : to || null, link || null, subject, NOTIFY_MODE, delivered, note]);
}

/* ---------- views ---------- */
function inquiryOut(r, full) {
  const o = { id: r.id, ref: r.ref, createdAt: r.created_at, updatedAt: r.updated_at, status: r.status, category: r.category, service: r.service, partner: r.partner, name: r.name, guests: r.guests, dateFrom: r.date_from ? r.date_from.toISOString().slice(0, 10) : null, dateTo: r.date_to ? r.date_to.toISOString().slice(0, 10) : null, timePref: r.time_pref, lang: r.lang, isTest: r.is_test };
  if (full) { o.email = r.email; o.phone = r.phone; o.message = r.message; o.guestLink = SITE + "/thread.html#t=" + r.guest_token; o.guestId = r.guest_id; }
  return o;
}
const offerOut = o => ({ id: o.id, status: o.status, createdAt: o.created_at, updatedAt: o.updated_at, data: o.data, totals: o.totals });
const guestOffer = o => { const t = Object.assign({}, o.totals); delete t.commission; delete t.commissionPct; delete t.partnerPayout; return { id: o.id, status: o.status, updatedAt: o.updated_at, data: Object.assign({}, o.data, { hiddenIceland: undefined }), totals: t, cancel: CANCEL_PRESETS[o.data.cancelPreset] }; };
const msgOut = m => ({ id: m.id, at: m.created_at, role: m.author_role, author: m.author, kind: m.kind, body: m.body, offerId: m.offer_id });

async function loadInquiryFor(user, id) {
  const r = await q("SELECT * FROM inquiries WHERE id=$1", [id]);
  const inq = r.rows[0];
  if (!inq) return null;
  if (user.role !== "admin" && inq.partner !== user.username) return null;
  return inq;
}
async function setStatus(inqId) {
  const r = await q("SELECT status FROM offers WHERE inquiry_id=$1 ORDER BY id DESC LIMIT 1", [inqId]);
  const map = { draft: "offer_drafted", ready: "offer_ready", sent: "sent", accepted: "accepted", declined: "declined" };
  const st = r.rows[0] ? map[r.rows[0].status] : "new";
  await q("UPDATE inquiries SET status=$2, updated_at=now() WHERE id=$1 AND status<>'closed'", [inqId, st]);
}

/* ---------- routes ---------- */
async function handle(req, res) {
  const url = new URL(req.url, "http://x");
  const p = url.pathname;
  const origin = req.headers.origin;
  const cors = {};
  if (origin && ORIGINS.includes(origin)) Object.assign(cors, { "Access-Control-Allow-Origin": origin, "Access-Control-Allow-Credentials": "true", Vary: "Origin" });
  const J = (code, obj, h) => send(res, code, obj, Object.assign({}, cors, h || {}));
  if (req.method === "OPTIONS") { res.writeHead(204, Object.assign(cors, { "Access-Control-Allow-Methods": "GET,POST,PUT,PATCH,OPTIONS", "Access-Control-Allow-Headers": "Content-Type, Authorization", "Access-Control-Max-Age": "600" })); return res.end(); }
  if (origin && !ORIGINS.includes(origin) && req.method !== "GET") return J(403, { error: "origin" });
  const ip = clientIp(req);
  if (limited("all:" + ip, 300, 60000)) return J(429, { error: "rate" });

  if (p === "/" || p === "/api/health") return J(200, { ok: true, service: "lri-inquiry-api", notify: NOTIFY_MODE });

  /* Public: new service inquiry */
  if (p === "/api/inquiries" && req.method === "POST") {
    if (limited("inq:" + ip, 5, 15 * 60000)) return J(429, { error: "rate", message: { en: "Too many requests. Please try again a little later.", is: "Of margar beiðnir. Reyndu aftur aðeins síðar." } });
    const b = await readBody(req, 16 * 1024);
    const lang = b.lang === "is" ? "is" : "en";
    if (str(b.website, 200) || str(b._honey, 200)) return J(200, { ok: true, message: thanks(lang) }); // honeypot: pretend success
    if (b.startedAt && Date.now() - Number(b.startedAt) < 2500) return J(200, { ok: true, message: thanks(lang) });
    const errs = [];
    const name = str(b.name, 120), email = str(b.email, 200).toLowerCase(), phone = str(b.phone, 40), message = str(b.message, 4000), service = str(b.service, 160);
    const category = CATEGORIES.includes(b.category) ? b.category : "";
    const dateFrom = str(b.dateFrom, 10), dateTo = str(b.dateTo, 10), timePref = str(b.timePref, 60);
    const guests = Math.round(Number(b.guests) || 0);
    if (name.length < 2) errs.push("name");
    if (!isEmail(email)) errs.push("email");
    if (phone && !/^[+()\d\s.-]{5,40}$/.test(phone)) errs.push("phone");
    if (!category) errs.push("category");
    if (dateFrom && !isDate(dateFrom)) errs.push("dateFrom");
    if (dateTo && (!isDate(dateTo) || (dateFrom && dateTo < dateFrom))) errs.push("dateTo");
    if (guests < 1 || guests > 200) errs.push("guests");
    if (message.length > 4000) errs.push("message");
    if ((message.match(/https?:\/\//g) || []).length > 3) errs.push("message");
    if (errs.length) return J(400, { error: "invalid", fields: errs, message: { en: "Please check the highlighted fields.", is: "Vinsamlegast yfirfarðu merktu reitina." } });
    const seq = await q("SELECT nextval('inquiry_ref_seq') AS n");
    const ref = "LRI-S-" + seq.rows[0].n;
    const token = rid(24);
    const isTest = /^TEST\b/i.test(name) || /\bTEST\b/.test(service);
    const r = await q("INSERT INTO inquiries (ref,category,service,partner,name,email,phone,date_from,date_to,time_pref,guests,message,lang,guest_token,is_test,ip_hash) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16) RETURNING *",
      [ref, category, service || null, ROUTING[category] || null, name, email, phone || null, dateFrom || null, dateTo || null, timePref || null, guests, message || null, lang, token, isTest, sha(ip + ":lri").slice(0, 16)]);
    const inq = r.rows[0];
    const g = await ensureGuest(email);
    await q("UPDATE inquiries SET guest_id=$2 WHERE id=$1", [inq.id, g.guestId]);
    if (g.password) await emailGuest(inq.id, email, lang, "welcome", { ref, guestId: g.guestId, password: g.password, link: SITE + "/thread.html#t=" + token });
    else await notify(inq, "guest");
    if (message) await q("INSERT INTO messages (inquiry_id,author_role,author,kind,body,read_by_guest) VALUES ($1,'guest',$2,'text',$3,true)", [inq.id, name, message]);
    await q("INSERT INTO messages (inquiry_id,author_role,author,kind,body,read_by_guest) VALUES ($1,'system','Luxury Rental Iceland','system',$2,true)", [inq.id, lang === "is" ? "Fyrirspurnin þín er komin til okkar. Svör og tilboð birtast hér í þessum einkaþræði." : "Your inquiry has reached us. Replies and offers will appear here in this private thread."]);
    if (inq.partner) await notify(inq, "partner"); else await notify(inq, "admin");
    return J(201, { ok: true, ref, threadUrl: SITE + "/thread.html#t=" + token, message: thanks(lang) });
  }

  /* Guest thread (private link, no account) */
  let m = p.match(/^\/api\/thread\/([A-Za-z0-9_-]{20,64})(\/.*)?$/);
  if (m) {
    if (limited("thr:" + ip, 60, 60000)) return J(429, { error: "rate" });
    const r = await q("SELECT * FROM inquiries WHERE guest_token=$1", [m[1]]);
    const inq = r.rows[0];
    if (!inq) return J(404, { error: "not_found" });
    const sub = m[2] || "";
    if (!sub && req.method === "GET") {
      const msgs = await q("SELECT * FROM messages WHERE inquiry_id=$1 ORDER BY id", [inq.id]);
      // Staff (signed-in partner of this inquiry, or LRI admin) also see offers that are ready but not yet sent, marked as a preview.
      const staff = await sessionUser(req);
      const staffView = !!staff && (staff.role === "admin" || staff.username === inq.partner);
      const offers = await q("SELECT * FROM offers WHERE inquiry_id=$1 AND status IN (" + (staffView ? "'ready'," : "") + "'sent','accepted','declined') ORDER BY id", [inq.id]);
      if (!staffView) await q("UPDATE messages SET read_by_guest=true WHERE inquiry_id=$1", [inq.id]);
      const vis = new Set(offers.rows.map(o => o.id));
      return J(200, { inquiry: { ref: inq.ref, category: inq.category, service: inq.service, name: inq.name, dateFrom: inquiryOut(inq).dateFrom, dateTo: inquiryOut(inq).dateTo, timePref: inq.time_pref, guests: inq.guests, lang: inq.lang, status: inq.status, isTest: inq.is_test, staffPreview: staffView },
        messages: msgs.rows.filter(x => x.kind !== "offer" || vis.has(x.offer_id)).map(msgOut), offers: offers.rows.map(guestOffer) });
    }
    if (sub === "/messages" && req.method === "POST") {
      if (limited("gmsg:" + ip, 20, 10 * 60000)) return J(429, { error: "rate" });
      const b = await readBody(req, 16 * 1024);
      const body = str(b.body, 4000);
      if (!body) return J(400, { error: "empty" });
      await q("INSERT INTO messages (inquiry_id,author_role,author,kind,body,read_by_guest) VALUES ($1,'guest',$2,'text',$3,true)", [inq.id, inq.name, body]);
      await q("UPDATE inquiries SET updated_at=now() WHERE id=$1", [inq.id]);
      await notify(inq, inq.partner ? "partner" : "admin");
      return J(201, { ok: true });
    }
    const om = sub.match(/^\/offers\/(\d+)\/(accept|decline)$/);
    if (om && req.method === "POST") {
      const o = await q("SELECT * FROM offers WHERE id=$1 AND inquiry_id=$2 AND status='sent'", [om[1], inq.id]);
      if (!o.rows[0]) return J(409, { error: "offer_not_open" });
      const st = om[2] === "accept" ? "accepted" : "declined";
      await q("UPDATE offers SET status=$2, updated_at=now() WHERE id=$1", [om[1], st]);
      await q("INSERT INTO messages (inquiry_id,author_role,author,kind,body) VALUES ($1,'system','Luxury Rental Iceland','system',$2)", [inq.id, st === "accepted" ? "The guest accepted the offer. / Gesturinn samþykkti tilboðið." : "The guest declined the offer. / Gesturinn hafnaði tilboðinu."]);
      await setStatus(inq.id);
      await notify(inq, inq.partner ? "partner" : "admin");
      return J(200, { ok: true, status: st });
    }
    return J(404, { error: "not_found" });
  }

  /* Guest portal: guest ID + password, or email + one-time code / magic link */
  if (p === "/api/guest/login" && req.method === "POST") {
    if (limited("glogin:" + ip, 10, 10 * 60000)) return J(429, { error: "rate" });
    const b = await readBody(req, 4096);
    const id = str(b.guestId, 20).toUpperCase();
    const r = await q("SELECT * FROM guests WHERE guest_id=$1", [id]);
    if (!checkPw(r.rows[0], String(b.password || "").slice(0, 200))) return J(401, { error: "bad_credentials" });
    const tok = await startGuestSession(id);
    return J(200, { ok: true, token: tok }, { "Set-Cookie": "lri_gsid=" + tok + "; Path=/; HttpOnly; Secure; SameSite=None; Max-Age=43200" });
  }
  if (p === "/api/guest/code" && req.method === "POST") {
    const b = await readBody(req, 4096);
    const email = str(b.email, 200).toLowerCase();
    if (limited("gcode:" + ip, 5, 15 * 60000) || limited("gcodee:" + email, 3, 15 * 60000)) return J(429, { error: "rate" });
    const ok = { ok: true, message: { en: "If this email has an inquiry with us, a sign-in code is on its way.", is: "Ef þetta netfang tengist fyrirspurn hjá okkur er innskráningarkóði á leiðinni." } };
    if (!isEmail(email)) return J(200, ok);
    const g = (await q("SELECT guest_id FROM guests WHERE email=$1", [email])).rows[0];
    if (!g) return J(200, ok);
    const code = String(crypto.randomInt(0, 1000000)).padStart(6, "0");
    const magic = rid(24);
    await q("UPDATE guest_codes SET used=true WHERE guest_id=$1 AND NOT used", [g.guest_id]);
    await q("INSERT INTO guest_codes (guest_id,code_hash,kind,expires_at) VALUES ($1,$2,'code',now()+interval '10 minutes'),($1,$3,'magic',now()+interval '10 minutes')", [g.guest_id, sha(g.guest_id + ":" + code), sha(magic)]);
    const last = (await q("SELECT id,lang FROM inquiries WHERE guest_id=$1 ORDER BY id DESC LIMIT 1", [g.guest_id])).rows[0];
    await emailGuest(last ? last.id : null, email, b.lang === "is" ? "is" : (last ? last.lang : "en"), "code", { code, magic: SITE + "/guest/#m=" + magic });
    return J(200, ok);
  }
  if (p === "/api/guest/verify" && req.method === "POST") {
    if (limited("gverify:" + ip, 10, 10 * 60000)) return J(429, { error: "rate" });
    const b = await readBody(req, 4096);
    let row;
    if (b.magic) row = (await q("SELECT * FROM guest_codes WHERE code_hash=$1 AND kind='magic' AND NOT used AND expires_at>now()", [sha(str(b.magic, 100))])).rows[0];
    else {
      const email = str(b.email, 200).toLowerCase();
      const g = (await q("SELECT guest_id FROM guests WHERE email=$1", [email])).rows[0];
      if (g) {
        const c = (await q("SELECT * FROM guest_codes WHERE guest_id=$1 AND kind='code' AND NOT used AND expires_at>now() ORDER BY id DESC LIMIT 1", [g.guest_id])).rows[0];
        if (c) { await q("UPDATE guest_codes SET tries=tries+1, used=(tries+1>=5) WHERE id=$1", [c.id]); if (c.code_hash === sha(g.guest_id + ":" + str(b.code, 10)) && c.tries < 5) row = c; }
      }
    }
    if (!row) return J(401, { error: "bad_code" });
    await q("UPDATE guest_codes SET used=true WHERE guest_id=$1", [row.guest_id]);
    const tok = await startGuestSession(row.guest_id);
    return J(200, { ok: true, token: tok }, { "Set-Cookie": "lri_gsid=" + tok + "; Path=/; HttpOnly; Secure; SameSite=None; Max-Age=43200" });
  }
  if (p === "/api/guest/me" && req.method === "GET") {
    const gid = await guestSession(req);
    if (!gid) return J(401, { error: "auth" });
    const r = await q("SELECT * FROM inquiries WHERE guest_id=$1 ORDER BY updated_at DESC", [gid]);
    return J(200, { guestId: gid, inquiries: r.rows.map(x => ({ ref: x.ref, service: x.service, category: x.category, status: x.status, updatedAt: x.updated_at, dateFrom: inquiryOut(x).dateFrom, token: x.guest_token, isTest: x.is_test })) });
  }
  if (p === "/api/guest/logout" && req.method === "POST") {
    const h = String(req.headers.authorization || ""); let tok = cookieOf(req, "lri_gsid"); if (!tok && h.startsWith("Bearer ")) tok = h.slice(7);
    if (tok) await q("DELETE FROM sessions WHERE token_hash=$1 AND kind='guest'", [sha(tok)]);
    return J(200, { ok: true }, { "Set-Cookie": "lri_gsid=; Path=/; HttpOnly; Secure; SameSite=None; Max-Age=0" });
  }

  /* Auth */
  if (p === "/api/auth/login" && req.method === "POST") {
    if (limited("login:" + ip, 10, 10 * 60000)) return J(429, { error: "rate" });
    const b = await readBody(req, 4096);
    const username = str(b.username, 60).toLowerCase();
    if (!verifyPassword(username, String(b.password || "").slice(0, 200))) return J(401, { error: "bad_credentials" });
    const tok = rid(32);
    await q("DELETE FROM sessions WHERE expires_at<now()");
    await q("INSERT INTO sessions (token_hash,username,expires_at) VALUES ($1,$2,now()+interval '" + SESSION_HOURS + " hours')", [sha(tok), username]);
    const u = USERS[username];
    return J(200, { ok: true, token: tok, user: { username, role: u.role || "partner", type: u.type || "service", label: u.label || username }, expiresInHours: SESSION_HOURS }, { "Set-Cookie": sidCookie(tok, SESSION_HOURS * 3600) });
  }
  if (p.startsWith("/api/auth/") || p.startsWith("/api/portal/")) {
    const user = await sessionUser(req);
    if (p === "/api/auth/logout" && req.method === "POST") {
      let tok = cookieOf(req, "lri_sid"); const h = String(req.headers.authorization || ""); if (!tok && h.startsWith("Bearer ")) tok = h.slice(7);
      if (tok) await q("DELETE FROM sessions WHERE token_hash=$1", [sha(tok)]);
      return J(200, { ok: true }, { "Set-Cookie": sidCookie("", 0) });
    }
    if (!user) return J(401, { error: "auth" });
    if (p === "/api/auth/me") return J(200, { user });
    return portal(req, res, p, user, J);
  }
  return J(404, { error: "not_found" });
}

function thanks(lang) {
  return { en: "Thank you. Your inquiry has been received. Nothing is booked and no payment has been taken. Replies and a price offer will appear in your private thread.", is: "Takk fyrir. Fyrirspurnin þín er móttekin. Ekkert hefur verið bókað og engin greiðsla tekin. Svör og verðtilboð birtast í einkaþræðinum þínum.", lang };
}

async function portal(req, res, p, user, J) {
  if (p === "/api/portal/inquiries" && req.method === "GET") {
    const r = user.role === "admin" ? await q("SELECT i.*, (SELECT count(*) FROM messages m WHERE m.inquiry_id=i.id AND m.author_role='guest' AND NOT m.read_by_partner) AS unread FROM inquiries i ORDER BY i.updated_at DESC LIMIT 500")
      : await q("SELECT i.*, (SELECT count(*) FROM messages m WHERE m.inquiry_id=i.id AND m.author_role='guest' AND NOT m.read_by_partner) AS unread FROM inquiries i WHERE partner=$1 ORDER BY i.updated_at DESC LIMIT 500", [user.username]);
    return J(200, { user, inquiries: r.rows.map(x => Object.assign(inquiryOut(x, false), { unread: Number(x.unread) })), partners: user.role === "admin" ? Object.keys(USERS).filter(k => (USERS[k].role || "partner") === "partner" && (USERS[k].type || "service") !== "accommodation") : undefined, notifyMode: NOTIFY_MODE });
  }
  if (p === "/api/portal/notifications" && req.method === "GET") {
    if (user.role !== "admin") return J(403, { error: "forbidden" });
    const r = await q("SELECT n.id,n.created_at,n.to_role,n.to_address,n.subject,n.mode,n.delivered,n.note,i.ref FROM notifications n LEFT JOIN inquiries i ON i.id=n.inquiry_id ORDER BY n.id DESC LIMIT 100");
    return J(200, { notifications: r.rows, mode: NOTIFY_MODE });
  }
  let m = p.match(/^\/api\/portal\/inquiries\/(\d+)(\/.*)?$/);
  if (m) {
    const inq = await loadInquiryFor(user, m[1]);
    if (!inq) return J(404, { error: "not_found" });
    const sub = m[2] || "";
    if (!sub && req.method === "GET") {
      const [msgs, offers] = await Promise.all([q("SELECT * FROM messages WHERE inquiry_id=$1 ORDER BY id", [inq.id]), q("SELECT * FROM offers WHERE inquiry_id=$1 ORDER BY id", [inq.id])]);
      await q("UPDATE messages SET read_by_partner=true WHERE inquiry_id=$1", [inq.id]);
      return J(200, { inquiry: inquiryOut(inq, true), messages: msgs.rows.map(msgOut), offers: offers.rows.map(offerOut), notifyPreview: notifyText("guest", inq.lang, SITE + "/thread.html#t=" + inq.guest_token, inq.ref), commissionRules: COMMISSION, cancelPresets: CANCEL_PRESETS });
    }
    if (!sub && req.method === "PATCH") {
      const b = await readBody(req, 4096);
      if (user.role !== "admin") return J(403, { error: "forbidden" });
      if (b.partner !== undefined) {
        const pt = b.partner ? str(b.partner, 60) : null;
        if (pt && !USERS[pt]) return J(400, { error: "partner" });
        await q("UPDATE inquiries SET partner=$2, updated_at=now() WHERE id=$1", [inq.id, pt]);
      }
      if (b.status === "closed" || b.status === "reopen") await q("UPDATE inquiries SET status=$2, updated_at=now() WHERE id=$1", [inq.id, b.status === "closed" ? "closed" : "new"]);
      if (b.status === "reopen") await setStatus(inq.id);
      return J(200, { ok: true });
    }
    if (sub === "/guest-reset" && req.method === "POST") {
      if (user.role !== "admin" || !inq.guest_id) return J(403, { error: "forbidden" });
      const pw = rid(15); const h = hashPw(pw);
      await q("UPDATE guests SET salt=$2, hash=$3, iterations=$4 WHERE guest_id=$1", [inq.guest_id, h.salt, h.hash, h.iterations]);
      return J(200, { guestId: inq.guest_id, password: pw, note: "Shown once. Give it to the guest only through a secure channel." });
    }
    if (sub === "/messages" && req.method === "POST") {
      const b = await readBody(req, 16 * 1024);
      const body = str(b.body, 4000);
      if (!body) return J(400, { error: "empty" });
      await q("INSERT INTO messages (inquiry_id,author_role,author,kind,body,read_by_partner) VALUES ($1,$2,$3,'text',$4,true)", [inq.id, user.role === "admin" ? "admin" : "partner", user.role === "admin" ? "Luxury Rental Iceland" : user.label, body]);
      await q("UPDATE inquiries SET updated_at=now() WHERE id=$1", [inq.id]);
      await notify(inq, "guest");
      return J(201, { ok: true });
    }
    if (sub === "/offers" && req.method === "POST") {
      const b = await readBody(req, 64 * 1024);
      const data = cleanOfferData(b.data);
      const totals = computeTotals(data);
      const r = await q("INSERT INTO offers (inquiry_id,status,data,totals,created_by) VALUES ($1,'draft',$2,$3,$4) RETURNING *", [inq.id, data, totals, user.username]);
      await q("INSERT INTO messages (inquiry_id,author_role,author,kind,offer_id,read_by_partner) VALUES ($1,$2,$3,'offer',$4,true)", [inq.id, user.role === "admin" ? "admin" : "partner", user.role === "admin" ? "Luxury Rental Iceland" : user.label, r.rows[0].id]);
      await setStatus(inq.id);
      return J(201, { offer: offerOut(r.rows[0]) });
    }
    const om = sub.match(/^\/offers\/(\d+)(\/(ready|send|draft))?$/);
    if (om) {
      const o = (await q("SELECT * FROM offers WHERE id=$1 AND inquiry_id=$2", [om[1], inq.id])).rows[0];
      if (!o) return J(404, { error: "not_found" });
      if (!om[2] && req.method === "PUT") {
        if (!["draft", "ready"].includes(o.status)) return J(409, { error: "locked" });
        const b = await readBody(req, 64 * 1024);
        const data = cleanOfferData(b.data);
        const r = await q("UPDATE offers SET data=$2, totals=$3, status='draft', updated_at=now() WHERE id=$1 RETURNING *", [o.id, data, computeTotals(data)]);
        await setStatus(inq.id);
        return J(200, { offer: offerOut(r.rows[0]) });
      }
      if (om[3] && req.method === "POST") {
        const to = om[3];
        if (to === "ready" && o.status !== "draft") return J(409, { error: "state" });
        if (to === "draft" && o.status !== "ready") return J(409, { error: "state" });
        if (to === "send" && o.status !== "ready") return J(409, { error: "state" });
        if (to === "ready") { const d = o.data; if (!o.totals.total || !d.validUntil) return J(400, { error: "incomplete", message: "An offer needs at least one priced line and a validity date." }); }
        const st = to === "send" ? "sent" : to;
        const r = await q("UPDATE offers SET status=$2, updated_at=now() WHERE id=$1 RETURNING *", [o.id, st]);
        if (st === "sent") await q("UPDATE messages SET created_at=now(), read_by_guest=false WHERE offer_id=$1", [o.id]);
        await setStatus(inq.id);
        if (st === "sent") await notify(inq, "guest");
        return J(200, { offer: offerOut(r.rows[0]), notifyMode: NOTIFY_MODE });
      }
    }
  }
  return J(404, { error: "not_found" });
}

const server = http.createServer((req, res) => {
  handle(req, res).catch(err => {
    const code = err.status || 500;
    if (code === 500) console.error(err);
    if (!res.headersSent) send(res, code, { error: code === 500 ? "server" : err.message });
  });
});
migrate().then(() => server.listen(PORT, () => console.log("lri-inquiry-api on " + PORT + ", notify=" + NOTIFY_MODE))).catch(e => { console.error("migrate failed", e); process.exit(1); });
