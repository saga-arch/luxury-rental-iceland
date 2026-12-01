window.LRI = window.LRI || {};

LRI.locations = [
  { id: "golden-circle" },
  { id: "south-coast" },
  { id: "reykjavik" },
  { id: "highlands" },
  { id: "west" }
];

LRI.amenities = [
  { id: "private-lagoon" },
  { id: "chef-kitchen" },
  { id: "sauna" },
  { id: "ocean-view" },
  { id: "fireplace" },
  { id: "cinema" },
  { id: "hot-tub" },
  { id: "mountain-view" },
  { id: "city-view" }
];

LRI.villas = [
  {
    id: "himinglaeva",
    name: "Villa Himinglæva",
    location: "south-coast",
    guests: 8,
    bedrooms: 4,
    baths: 4,
    amenities: ["private-lagoon", "chef-kitchen", "sauna", "ocean-view", "fireplace"],
    rate: 189000,
    scene: "coast",
    scenes: ["coast", "night", "ice"],
    image: "himinglaeva.webp",
    alt: {
      en: "Illustrative image of a fictional quiet house above a black-sand beach on Iceland’s South Coast, with a steaming stone lagoon and the open sea.",
      is: "Myndskreyting af skálduðu kyrrlátu húsi ofan við svartan sand á Suðurströndinni, með gufandi steinlóni og opnu hafi."
    },
    blurb: {
      en: "A quiet house above black sand, turned toward the open sea.",
      is: "Kyrrlátt hús ofan við svartan sand, snúið að opnu hafi."
    },
    description: {
      en: "Villa Himinglæva is a sample listing imagined for the South Coast: long rooms, a sheltered outdoor lagoon, and a kitchen meant for a private chef. The atmosphere is hush and mineral — dark stone, pale timber, and wide glass that holds the weather rather than competing with it. This is demonstration content only, not a bookable house.",
      is: "Villa Himinglæva er sýnishorn, hugsað fyrir Suðurströndina: löng herbergi, skjólgott útilón og eldhús ætlað einkakokki. Andrúmsloftið er hljótt og steinætt — dökkur steinn, fölvi viður og breitt gler sem heldur veðrinu fremur en að keppa við það. Þetta er aðeins sýnishorn, ekki hús til bókunar."
    }
  },
  {
    id: "birta",
    name: "Villa Birta",
    location: "golden-circle",
    guests: 10,
    bedrooms: 5,
    baths: 5,
    amenities: ["hot-tub", "chef-kitchen", "fireplace", "mountain-view", "sauna"],
    rate: 215000,
    scene: "circle",
    scenes: ["circle", "moss", "lodge"],
    image: "birta.webp",
    alt: {
      en: "Illustrative image of a fictional valley house in a Golden Circle landscape, with a timber terrace and a steaming tub facing low mountains.",
      is: "Myndskreyting af skálduðu dalhúsi í landslagi Gullna hringsins, með viðarverönd og gufandi potti sem horfir að lágum fjöllum."
    },
    blurb: {
      en: "A generous valley house for gatherings that still want privacy.",
      is: "Rúmgott dalhús fyrir samkomur sem þó vilja næði."
    },
    description: {
      en: "Villa Birta is a sample Golden Circle residence: five bedrooms arranged around a central hearth, a long dining table, and a hot-spring tub looking toward low mountains. It is drawn as a place for family or friends who prefer space to spectacle. This is demonstration content only, not a bookable house.",
      is: "Villa Birta er sýnishorn af húsi við Gullna hringinn: fimm svefnherbergi umhverfis arin í miðju, langt matarborð og heitur pottur sem horfir að lágum fjöllum. Húsið er hugsað fyrir fjölskyldu eða vini sem kjósa rými fremur en sýningarleik. Þetta er aðeins sýnishorn, ekki hús til bókunar."
    }
  },
  {
    id: "hus-nott",
    name: "Hús Nótt",
    location: "reykjavik",
    guests: 6,
    bedrooms: 3,
    baths: 3,
    amenities: ["city-view", "fireplace", "chef-kitchen", "sauna"],
    rate: 142000,
    scene: "city",
    scenes: ["city", "night", "lodge"],
    image: "hus-nott.webp",
    alt: {
      en: "Illustrative image of a fictional town residence at dusk, quietly set back near a harbour, with warm light in the windows.",
      is: "Myndskreyting af skálduðu bæjarhúsi í rökkri, staðsett í næði nálægt höfn, með hlýju ljósi í gluggum."
    },
    blurb: {
      en: "A composed town residence, close to the harbour and quietly set back.",
      is: "Yfirvegað bæjarhús, nálægt höfninni og staðsett í næði."
    },
    description: {
      en: "Hús Nótt is a sample Reykjavík town house: three bedrooms, a sauna, and rooms proportioned for lingering rather than entertaining at scale. The intent is urban calm — dark interiors, a fire, and a walk to the water. This is demonstration content only, not a bookable house.",
      is: "Hús Nótt er sýnishorn af bæjarhúsi í Reykjavík: þrjú svefnherbergi, gufubað og rými sem eru miðuð við dvöl fremur en stórar veislur. Ætlunin er kyrrð í borg — dimm innrétting, eldur og stuttur gangur að höfninni. Þetta er aðeins sýnishorn, ekki hús til bókunar."
    }
  },
  {
    id: "moberg",
    name: "Villa Móberg",
    location: "highlands",
    guests: 8,
    bedrooms: 4,
    baths: 3,
    amenities: ["mountain-view", "fireplace", "sauna", "hot-tub", "chef-kitchen"],
    rate: 198000,
    scene: "highlands",
    scenes: ["highlands", "ice", "moss"],
    image: "moberg.webp",
    alt: {
      en: "Illustrative image of a fictional highland house of stone and glass between ridgelines, with a small outdoor tub under a pale sky.",
      is: "Myndskreyting af skálduðu hálendishúsi úr steini og gleri milli fjallshryggja, með litlum útilpotti undir fölum himni."
    },
    blurb: {
      en: "A highland retreat held between ridgelines and a wide, pale sky.",
      is: "Hálendisathvarf milli fjallshryggja og víðs, fölts himins."
    },
    description: {
      en: "Villa Móberg is a sample Highlands house, imagined for travellers who want distance and a long view. Stone and glass, a fire at the centre, and a sauna for the return from cold air. Access would be seasonal and carefully planned. This is demonstration content only, not a bookable house.",
      is: "Villa Móberg er sýnishorn af húsi á hálendinu, hugsað fyrir ferðalanga sem vilja fjarlægð og langt útsýni. Steinn og gler, eldur í miðju og gufubað eftir endurkomuna úr köldu lofti. Aðkoma væri árstíðabundin og vandlega skipulögð. Þetta er aðeins sýnishorn, ekki hús til bókunar."
    }
  },
  {
    id: "aska",
    name: "Villa Aska",
    location: "south-coast",
    guests: 12,
    bedrooms: 6,
    baths: 6,
    amenities: ["private-lagoon", "cinema", "chef-kitchen", "sauna", "ocean-view", "fireplace"],
    rate: 268000,
    scene: "night",
    scenes: ["night", "coast", "lodge"],
    image: "aska.webp",
    alt: {
      en: "Illustrative winter image of a fictional South Coast house beside a steaming lagoon, with snow on black sand and the sea beyond.",
      is: "Myndskreyting að vetri af skálduðu húsi á Suðurströndinni við gufandi lón, með snjó á svörtum sandi og sjó í baksýn."
    },
    blurb: {
      en: "The largest of the sample houses — a winter gathering place by the sea.",
      is: "Stærsta sýnishornið — vetrarsamkomustaður við sjó."
    },
    description: {
      en: "Villa Aska is a sample estate on the South Coast, drawn for larger parties who still want the feeling of a private house. A screening room, a chef’s kitchen, and an outdoor lagoon sit within a dark, quiet envelope. This is demonstration content only, not a bookable house.",
      is: "Villa Aska er sýnishorn af eign á Suðurströndinni, teiknað fyrir stærri hópa sem vilja samt tilfinningu einkahúss. Sýningarherbergi, eldhús fyrir kokk og útilón hvíla í dökku, kyrru umhverfi. Þetta er aðeins sýnishorn, ekki hús til bókunar."
    }
  },
  {
    id: "kolur",
    name: "Villa Kolur",
    location: "west",
    guests: 4,
    bedrooms: 2,
    baths: 2,
    amenities: ["ocean-view", "fireplace", "hot-tub", "sauna"],
    rate: 128000,
    scene: "west",
    scenes: ["west", "moss", "ice"],
    image: "kolur.webp",
    alt: {
      en: "Illustrative image of a small fictional west-coast cottage with a hot tub on a deck looking toward still water.",
      is: "Myndskreyting af litlu skálduðu húsi á Vesturlandi, með heitum potti á palli sem horfir að kyrru vatni."
    },
    blurb: {
      en: "A small west-coast hideaway for two, or a close four.",
      is: "Lítið athvarf á Vesturlandi fyrir tvo, eða náinn fjögurra manna hóp."
    },
    description: {
      en: "Villa Kolur is a sample West Iceland cottage at a more intimate scale: two bedrooms, a fire, and a tub looking toward the water. It is intended as a quiet pause rather than a statement. This is demonstration content only, not a bookable house.",
      is: "Villa Kolur er sýnishorn af húsi á Vesturlandi í nánari skala: tvö svefnherbergi, eldur og pottur sem horfir að vatninu. Það er hugsað sem kyrrlátt hlé, ekki yfirlýsing. Þetta er aðeins sýnishorn, ekki hús til bókunar."
    }
  }
];

LRI.experiences = [
  {
    id: "glacier",
    scene: "ice",
    featured: true,
    image: "glacier.webp",
    alt: {
      en: "Illustrative image of a quiet, empty glacier in soft morning light.",
      is: "Myndskreyting af kyrru, auðu jökullandslagi í mjúku morgunljósi."
    },
    name: { en: "Private glacier morning", is: "Einkamorgunn á jökli" },
    blurb: {
      en: "A slow, guided walk on ice with no group around you — timed for light, not for a schedule.",
      is: "Hæg, leiðsögð ganga á ís án hóps í kringum þig — miðuð við ljósið, ekki við tímaáætlun."
    }
  },
  {
    id: "lagoon",
    scene: "night",
    image: "lagoon.webp",
    alt: {
      en: "Illustrative image of a small private stone lagoon steaming in a moss and lava landscape at dusk. Not a named spa.",
      is: "Myndskreyting af litlu einkalóni úr steini, gufandi í mosa- og hraunlandslagi í rökkri. Ekki nafngreindur baðstaður."
    },
    name: { en: "A quiet lagoon soak", is: "Kyrr stund í lóni" },
    blurb: {
      en: "A reserved hour in warm water, after the day has thinned. Not tied to any named spa.",
      is: "Frátekin stund í volgu vatni, þegar deginum hefur slotað. Óháð nafngreindum baðstöðum."
    }
  },
  {
    id: "table",
    scene: "lodge",
    image: "table.webp",
    alt: {
      en: "Illustrative image of a private dining table in a quiet house, set with simple food beside a fire and evening windows.",
      is: "Myndskreyting af einkaborði í kyrru húsi, dukkuðu með einfaldri matseld við eld og kvöldglugga."
    },
    name: { en: "A chef at the house", is: "Kokkur á húsinu" },
    blurb: {
      en: "A private table in your villa, built around Icelandic produce and the rhythm of the evening.",
      is: "Einkaborð í villunni, byggt utan um íslenskt hráefni og takt kvöldsins."
    }
  },
  {
    id: "highlands-day",
    scene: "highlands",
    image: "highlands.webp",
    alt: {
      en: "Illustrative aerial image of a fictional highland interior, with pale braided rivers and dark ridges.",
      is: "Myndskreyting tekin úr lofti af skálduðu hálendi, með fölum kvíslótum ám og dökkum hryggjum."
    },
    name: { en: "Highlands by air", is: "Hálendið úr lofti" },
    blurb: {
      en: "A carefully planned day into the interior, when weather allows, and a return before dusk.",
      is: "Vandlega skipulagður dagur inn á hálendið, þegar veður leyfir, og heimkoma fyrir rökkur."
    }
  },
  {
    id: "lights",
    scene: "hero",
    image: "lights.webp",
    alt: {
      en: "Illustrative night image of a quiet, unnamed hillside and still water under a soft aurora.",
      is: "Myndskreyting að nóttu: kyrr, ónafngreind hæð og kyrrt vatn undir mjúkum norðurljósum."
    },
    name: { en: "A night for the lights", is: "Nótt til ljósa" },
    blurb: {
      en: "A patient, private vigil when the sky is clear — no chase, no convoy, no spectacle.",
      is: "Þolinmóð vaka í næði þegar himinn er heiðskír — engin elting, engin fylgd, engin sýning."
    }
  },
  {
    id: "horses",
    scene: "moss",
    image: "horses.webp",
    alt: {
      en: "Illustrative image of Icelandic horses grazing in pasture at dusk, with no riders.",
      is: "Myndskreyting af íslenskum hrossum í haga í rökkri, án knapa."
    },
    name: { en: "Dusk on horseback", is: "Rökkurstund á hestbaki" },
    blurb: {
      en: "A short ride through coastal or valley pasture at the soft end of the day.",
      is: "Stuttur reiðtúr um strand- eða dalhaglendi við mjúkan enda dagsins."
    }
  }
];

LRI.transport = [
  {
    id: "arrival",
    num: "01",
    name: { en: "Airport arrival", is: "Flugvallarkoma" },
    blurb: {
      en: "A private vehicle at Keflavík, timed to your flight, with a quiet transfer to the house or the city.",
      is: "Einkabíll á Keflavíkurflugvelli, tímasettur að fluginu þínu, og kyrrlát ferð að húsinu eða í bæinn."
    }
  },
  {
    id: "chauffeur",
    num: "02",
    name: { en: "A dedicated chauffeur", is: "Fastráðinn bílstjóri" },
    blurb: {
      en: "The same driver throughout the journey — discreet, unhurried, and familiar with the day’s plan.",
      is: "Sami bílstjórinn alla ferðina — nærgætinn, óþvingaður og kunnugur dagsplaninu."
    }
  },
  {
    id: "highland",
    num: "03",
    name: { en: "Highland transfer", is: "Ferð á hálendið" },
    blurb: {
      en: "A capable vehicle and an experienced driver for interior roads, arranged only when conditions allow.",
      is: "Öflugt ökutæki og reyndur bílstjóri fyrir hálendisvegi, aðeins skipulagt þegar aðstæður leyfa."
    }
  }
];

LRI.lodges = [
  {
    id: "hljod",
    name: "Lodge Hljóð",
    location: "west",
    guests: 16,
    scene: "lodge",
    image: "hljod.webp",
    alt: {
      en: "Illustrative dusk image of a fictional low-profile lodge along a western shore.",
      is: "Myndskreyting í rökkri af skálduðum lágum bústað meðfram vesturströnd."
    },
    blurb: {
      en: "A sample lodge imagined for a long stay on the western shore — communal rooms, private suites, and a low profile in the landscape.",
      is: "Sýnishorn af lodge, hugsað fyrir langa dvöl við vesturströndina — sameiginleg rými, einkasvítur og lágt snið í landslaginu."
    }
  },
  {
    id: "fjall",
    name: "Lodge Fjall",
    location: "highlands",
    guests: 12,
    scene: "highlands",
    image: "fjall.webp",
    alt: {
      en: "Illustrative image of a fictional highland lodge of stone and timber between ridges.",
      is: "Myndskreyting af skálduðum hálendisbústað úr steini og viði milli hryggja."
    },
    blurb: {
      en: "A sample highland lodge for a short season: fire, stone, and a view held between ridges.",
      is: "Sýnishorn af hálendis-lodge fyrir stutta vertíð: eldur, steinn og útsýni milli hryggja."
    }
  },
  {
    id: "saela",
    name: "Lodge Sæla",
    location: "south-coast",
    guests: 20,
    scene: "coast",
    image: "saela.webp",
    alt: {
      en: "Illustrative image of a fictional coastal lodge of stone and timber above a black-sand beach.",
      is: "Myndskreyting af skálduðum strandbústað úr steini og viði ofan við svartan sand."
    },
    blurb: {
      en: "A sample coastal lodge drawn for a house-party scale, still reserved in tone.",
      is: "Sýnishorn af strand-lodge í stærð húsveislu, sem þó heldur stilltum tóni."
    }
  }
];

LRI.fmtRate = function (n) {
  if (LRI.lang === "is") {
    return "frá " + n.toLocaleString("is-IS") + " kr. á nótt";
  }
  return "from " + n.toLocaleString("en-IS") + " ISK / night";
};

LRI.locationLabel = function (id) {
  var key = (LRI.LOC_KEYS || {})[id];
  return key ? LRI.t(key) : id;
};

LRI.amenityLabel = function (id) {
  var key = (LRI.AMENITY_KEYS || {})[id];
  return key ? LRI.t(key) : id;
};

LRI.getVilla = function (id) {
  return LRI.villas.find(function (v) { return v.id === id; });
};

LRI.guestLabel = function (n) {
  return LRI.lang === "is" ? (n + " gestir") : (n + " guests");
};

LRI.roomFacts = function (beds, baths) {
  return LRI.lang === "is"
    ? beds + " svefnherbergi · " + baths + " baðherbergi"
    : beds + " bedrooms · " + baths + " baths";
};

LRI.villaFacts = function (villa) {
  return LRI.lang === "is"
    ? villa.guests + " gestir · " + villa.bedrooms + " svefnherbergi · " + villa.baths + " baðherbergi"
    : villa.guests + " guests · " + villa.bedrooms + " bedrooms · " + villa.baths + " baths";
};

LRI.resultsCount = function (n) {
  if (LRI.lang === "is") return n + " sýnishorn";
  return n + " sample listing" + (n === 1 ? "" : "s");
};

LRI.scapeAria = function (name) {
  return LRI.lang === "is"
    ? "Abstrakt landslag fyrir " + name
    : "Abstract landscape for " + name;
};

LRI.escHtml = function (s) {
  return String(s || "")
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;");
};

LRI.photoAlt = function (item) {
  if (item && item.alt) return LRI.tx(item.alt);
  var n = item && item.name;
  if (n && typeof n === "object") n = LRI.tx(n);
  return LRI.scapeAria(n || "");
};

LRI.photoScene = function (item) {
  var alt = LRI.escHtml(LRI.photoAlt(item));
  if (item && item.image) {
    return '<div class="scene"><img src="images/' + item.image + '" alt="' + alt + '" width="1600" height="1200"></div>' +
      '<span class="illus-tag">' + LRI.t("tag.illustrative") + "</span>";
  }
  var scene = (item && item.scene) || "hero";
  return '<div class="scene scene-' + scene + '" role="img" aria-label="' + alt + '"></div>';
};
