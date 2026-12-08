/* Sample demo data for the partner demo area. All listings, services, guests and amounts are fictional.
   v2: each account stores two sections, "accommodation" and "service". Saved v1 data (accommodation only)
   is migrated by auth.js. */
window.LRI_PARTNER_DEMO = (function () {
  var PHOTOS = ["lagoon", "glacier", "highlands", "lights", "hus-nott", "saela", "moberg", "kolur", "fjall", "horses", "table", "aska"];
  var AMENITIES = ["hot-tub", "sauna", "fireplace", "chef-kitchen", "private-lagoon", "ocean-view", "mountain-view", "city-view", "cinema"];
  var CATEGORIES = ["chef", "driver", "boat", "flight", "tour"];
  var PRICE_UNITS = ["person", "group"];
  /* Time slots offered per day in service mode. */
  var SLOT_TIMES = ["09:00", "12:00", "15:00", "18:00"];

  /* Which dashboard a demo account opens in. "both" = switchable (the generic demo account). */
  var PARTNER_TYPES = {
    "partner-01": "accommodation",
    "partner-02": "accommodation",
    "partner-03": "accommodation",
    "partner-04": "service",
    "partner-05": "service",
    "partner-06": "service",
    "demo": "both"
  };

  var LISTINGS = {
    "partner-01": { name: "Sample Villa 01", region: "south-coast", price: 165000, photos: ["lagoon", "glacier", "hus-nott"], bedrooms: 4, beds: 5, baths: 3, amenities: ["hot-tub", "sauna", "fireplace", "ocean-view"] },
    "partner-02": { name: "Sample Lodge 02", region: "golden-circle", price: 145000, photos: ["highlands", "lights", "saela"], bedrooms: 5, beds: 6, baths: 3, amenities: ["hot-tub", "fireplace", "mountain-view"] },
    "partner-03": { name: "Sample House 03", region: "west", price: 125000, photos: ["fjall", "moberg", "kolur"], bedrooms: 3, beds: 4, baths: 2, amenities: ["hot-tub", "fireplace", "ocean-view"] },
    "partner-04": { name: "Sample Retreat 04", region: "north", price: 185000, photos: ["lights", "lagoon", "aska"], bedrooms: 6, beds: 7, baths: 4, amenities: ["sauna", "hot-tub", "private-lagoon"] },
    "partner-05": { name: "Sample Cabin 05", region: "east", price: 95000, photos: ["horses", "hus-nott", "highlands"], bedrooms: 2, beds: 3, baths: 1, amenities: ["fireplace", "mountain-view"] },
    "partner-06": { name: "Sample Villa 06", region: "reykjavik-area", price: 135000, photos: ["saela", "table", "glacier"], bedrooms: 3, beds: 4, baths: 2, amenities: ["hot-tub", "chef-kitchen", "cinema"] },
    "demo":       { name: "Sample Partner House", region: "south-coast", price: 150000, photos: ["lagoon", "lights", "highlands"], bedrooms: 4, beds: 5, baths: 3, amenities: ["hot-tub", "sauna", "fireplace"] }
  };

  var DESCRIPTIONS = {
    en: "A quiet, private house imagined for this demo: generous living spaces, wide windows toward the landscape, and a hot tub under the open sky. Sample content only, not a bookable property.",
    is: "Kyrrlátt, einkahús hugsað fyrir þessa prufuútgáfu: rúmgóð stofurými, stórir gluggar út í landslagið og heitur pottur undir berum himni. Aðeins sýnishorn, ekki eign til bókunar."
  };

  var SERVICES = {
    "partner-04": {
      name: "Sample Private Chef Experience 04", category: "chef", region: "reykjavik-area",
      duration: { en: "3 hours", is: "3 klukkustundir" }, groupMin: 2, groupMax: 10, priceUnit: "person", price: 29000,
      meetingPoint: { en: "At the guests' villa or apartment in the Reykjavík area", is: "Í villu eða íbúð gestanna á höfuðborgarsvæðinu" },
      included: { en: "Private chef, seasonal menu, local ingredients, table setting and clearing up.", is: "Einkakokkur, árstíðabundinn matseðill, staðbundið hráefni, uppdekkað borð og frágangur." },
      description: { en: "A private chef cooks a seasonal Icelandic dinner in your own kitchen, with wine pairings on request. Sample content only.", is: "Einkakokkur eldar árstíðabundinn íslenskan kvöldverð í þínu eigin eldhúsi, með vínmeðmælum sé þess óskað. Aðeins sýnishorn." },
      photos: ["table", "saela", "aska"]
    },
    "partner-05": {
      name: "Sample Private Boat Trip 05", category: "boat", region: "north",
      duration: { en: "2.5 hours", is: "2,5 klukkustundir" }, groupMin: 2, groupMax: 12, priceUnit: "group", price: 240000,
      meetingPoint: { en: "Harbour meeting point in North Iceland", is: "Mæting í höfn á Norðurlandi" },
      included: { en: "Private boat and crew, warm overalls, hot drinks and light refreshments.", is: "Einkabátur og áhöfn, hlýir gallar, heitir drykkir og léttar veitingar." },
      description: { en: "A private boat trip along the coast to look for whales and seabirds, with the whole boat reserved for your group. Sample content only.", is: "Einkabátsferð með ströndinni í leit að hvölum og sjófuglum, þar sem allur báturinn er frátekinn fyrir hópinn þinn. Aðeins sýnishorn." },
      photos: ["fjall", "lagoon", "moberg"]
    },
    "partner-06": {
      name: "Sample Private Driver 06", category: "driver", region: "south-coast",
      duration: { en: "Full day, up to 10 hours", is: "Heill dagur, allt að 10 klukkustundir" }, groupMin: 1, groupMax: 6, priceUnit: "group", price: 185000,
      meetingPoint: { en: "Pickup at your accommodation in Reykjavík or the south", is: "Sótt á gististað þinn í Reykjavík eða á Suðurlandi" },
      included: { en: "Private driver-guide, comfortable vehicle, flexible route and stops for photos.", is: "Einkabílstjóri og leiðsögumaður, þægilegur bíll, sveigjanleg leið og stopp fyrir myndatökur." },
      description: { en: "A private driver-guide takes your group along the South Coast at your own pace. Sample content only.", is: "Einkabílstjóri og leiðsögumaður fer með hópinn þinn um Suðurlandið á ykkar hraða. Aðeins sýnishorn." },
      photos: ["glacier", "highlands", "horses"]
    },
    "demo": {
      name: "Sample Private Chef Dinner", category: "chef", region: "reykjavik-area",
      duration: { en: "3 hours", is: "3 klukkustundir" }, groupMin: 2, groupMax: 8, priceUnit: "person", price: 32000,
      meetingPoint: { en: "At the guests' accommodation", is: "Á gististað gestanna" },
      included: { en: "Private chef, four-course seasonal menu, local ingredients and clearing up.", is: "Einkakokkur, fjögurra rétta árstíðabundinn matseðill, staðbundið hráefni og frágangur." },
      description: { en: "A private chef prepares a four-course Icelandic dinner where you are staying. Sample content only, not a bookable service.", is: "Einkakokkur útbýr fjögurra rétta íslenskan kvöldverð þar sem þú dvelur. Aðeins sýnishorn, ekki þjónusta til bókunar." },
      photos: ["table", "lights", "saela"]
    }
  };

  /* Bookings are placed relative to the current month so the demo always looks current. m = month offset, d = day. */
  var BOOKINGS = [
    { id: "DEMO-1001", guest: { en: "Sample guest A", is: "Sýnigestur A" }, in: [0, 12], out: [0, 15], guests: 4, type: "normal", status: "confirmed" },
    { id: "DEMO-1002", guest: { en: "Sample guest B", is: "Sýnigestur B" }, in: [0, 20], out: [0, 24], guests: 6, type: "nonrefundable", status: "confirmed" },
    { id: "DEMO-1003", guest: { en: "Sample guest C", is: "Sýnigestur C" }, in: [1, 3], out: [1, 8], guests: 2, type: "package", status: "confirmed" },
    { id: "DEMO-1004", guest: { en: "Sample guest D", is: "Sýnigestur D" }, in: [1, 15], out: [1, 18], guests: 5, type: "normal", status: "confirmed" },
    { id: "DEMO-1005", guest: { en: "Sample guest E", is: "Sýnigestur E" }, in: [1, 22], out: [1, 25], guests: 3, type: "nonrefundable", status: "cancelled" },
    { id: "DEMO-1006", guest: { en: "Sample guest F", is: "Sýnigestur F" }, in: [2, 5], out: [2, 9], guests: 8, type: "package", status: "confirmed" }
  ];

  var BLOCKED = [[0, 27], [0, 28], [2, 18], [2, 19]];

  var SERVICE_BOOKINGS = [
    { id: "DEMO-S201", guest: { en: "Sample guest A", is: "Sýnigestur A" }, on: [0, 11], time: "18:00", guests: 6, type: "normal", status: "confirmed" },
    { id: "DEMO-S202", guest: { en: "Sample guest B", is: "Sýnigestur B" }, on: [0, 14], time: "12:00", guests: 4, type: "nonrefundable", status: "confirmed" },
    { id: "DEMO-S203", guest: { en: "Sample guest C", is: "Sýnigestur C" }, on: [0, 22], time: "18:00", guests: 8, type: "package", status: "confirmed" },
    { id: "DEMO-S204", guest: { en: "Sample guest D", is: "Sýnigestur D" }, on: [1, 6], time: "15:00", guests: 2, type: "normal", status: "confirmed" },
    { id: "DEMO-S205", guest: { en: "Sample guest E", is: "Sýnigestur E" }, on: [1, 19], time: "09:00", guests: 5, type: "nonrefundable", status: "cancelled" },
    { id: "DEMO-S206", guest: { en: "Sample guest F", is: "Sýnigestur F" }, on: [2, 8], time: "12:00", guests: 10, type: "package", status: "confirmed" }
  ];

  var BLOCKED_SLOTS = [[0, 26, "09:00"], [0, 26, "12:00"], [2, 17, "18:00"]];

  var COMMISSION = { normal: 0.10, nonrefundable: 0.08, package: 0.07 };

  function pad(n) { return (n < 10 ? "0" : "") + n; }
  function iso(y, m, d) { return y + "-" + pad(m + 1) + "-" + pad(d); }
  function relDate(base, off, day) {
    var dt = new Date(base.getFullYear(), base.getMonth() + off, 1);
    var last = new Date(dt.getFullYear(), dt.getMonth() + 1, 0).getDate();
    return iso(dt.getFullYear(), dt.getMonth(), Math.min(day, last));
  }
  function nights(a, b) {
    return Math.round((Date.parse(b + "T00:00:00Z") - Date.parse(a + "T00:00:00Z")) / 86400000);
  }
  function copy(o) { return JSON.parse(JSON.stringify(o)); }

  function partnerType(username) { return PARTNER_TYPES[username] || "accommodation"; }

  function accommodationDefaults(username, base) {
    var l = LISTINGS[username] || LISTINGS.demo;
    return {
      listing: {
        name: l.name,
        region: l.region,
        price: l.price,
        bedrooms: l.bedrooms,
        beds: l.beds,
        baths: l.baths,
        amenities: l.amenities.slice(),
        description: { en: DESCRIPTIONS.en, is: DESCRIPTIONS.is },
        photos: l.photos.slice()
      },
      blocked: BLOCKED.map(function (b) { return relDate(base, b[0], b[1]); }),
      bookings: BOOKINGS.map(function (b) {
        var ci = relDate(base, b.in[0], b.in[1]);
        var co = relDate(base, b.out[0], b.out[1]);
        return { id: b.id, guest: b.guest, checkIn: ci, checkOut: co, nights: nights(ci, co), guests: b.guests, type: b.type, status: b.status };
      }),
      cancellation: {
        policy: "moderate",
        freeDays: 14,
        lateFee: 50,
        noShowFee: 100,
        nonRefundableOffered: true,
        nonRefundableDiscount: 10
      }
    };
  }

  function serviceDefaults(username, base) {
    var s = SERVICES[username] || SERVICES.demo;
    var listing = copy(s);
    return {
      listing: listing,
      blockedSlots: BLOCKED_SLOTS.map(function (b) { return relDate(base, b[0], b[1]) + "T" + b[2]; }),
      bookings: SERVICE_BOOKINGS.map(function (b) {
        return { id: b.id, guest: b.guest, date: relDate(base, b.on[0], b.on[1]), time: b.time, guests: b.guests, type: b.type, status: b.status };
      }),
      cancellation: {
        policy: "flexible",
        freeDays: 1,
        lateFee: 100,
        noShowFee: 100,
        nonRefundableOffered: false,
        nonRefundableDiscount: 10
      }
    };
  }

  function defaults(username, base) {
    base = base || new Date();
    var type = partnerType(username);
    return {
      version: 2,
      activeMode: type === "service" ? "service" : "accommodation",
      accommodation: accommodationDefaults(username, base),
      service: serviceDefaults(username, base)
    };
  }

  return {
    PHOTOS: PHOTOS, AMENITIES: AMENITIES, CATEGORIES: CATEGORIES, PRICE_UNITS: PRICE_UNITS, SLOT_TIMES: SLOT_TIMES,
    COMMISSION: COMMISSION, PARTNER_TYPES: PARTNER_TYPES, partnerType: partnerType, defaults: defaults, nights: nights
  };
})();
