/* Sample demo data for the partner demo area. All listings, guests and amounts are fictional. */
window.LRI_PARTNER_DEMO = (function () {
  var PHOTOS = ["lagoon", "glacier", "highlands", "lights", "hus-nott", "saela", "moberg", "kolur", "fjall", "horses", "table", "aska"];

  var LISTINGS = {
    "partner-01": { name: "Sample Villa 01", region: "south-coast", price: 165000, photos: ["lagoon", "glacier", "hus-nott"] },
    "partner-02": { name: "Sample Lodge 02", region: "golden-circle", price: 145000, photos: ["highlands", "lights", "saela"] },
    "partner-03": { name: "Sample House 03", region: "west", price: 125000, photos: ["fjall", "moberg", "kolur"] },
    "partner-04": { name: "Sample Retreat 04", region: "north", price: 185000, photos: ["lights", "lagoon", "aska"] },
    "partner-05": { name: "Sample Cabin 05", region: "east", price: 95000, photos: ["horses", "hus-nott", "highlands"] },
    "partner-06": { name: "Sample Villa 06", region: "reykjavik-area", price: 135000, photos: ["saela", "table", "glacier"] },
    "demo":       { name: "Sample Partner House", region: "south-coast", price: 150000, photos: ["lagoon", "lights", "highlands"] }
  };

  var DESCRIPTIONS = {
    en: "A quiet, private house imagined for this demo: generous living spaces, wide windows toward the landscape, and a hot tub under the open sky. Sample content only, not a bookable property.",
    is: "Kyrrlátt, einkahús hugsað fyrir þessa prufuútgáfu: rúmgóð stofurými, stórir gluggar út í landslagið og heitur pottur undir berum himni. Aðeins sýnishorn, ekki eign til bókunar."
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

  function defaults(username, base) {
    base = base || new Date();
    var l = LISTINGS[username] || LISTINGS.demo;
    return {
      version: 1,
      listing: {
        name: l.name,
        region: l.region,
        price: l.price,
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

  return { PHOTOS: PHOTOS, COMMISSION: COMMISSION, defaults: defaults, nights: nights };
})();
