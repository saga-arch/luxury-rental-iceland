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
    name: { en: "Private glacier morning", is: "Einkamorgunn á jökli" },
    blurb: {
      en: "A slow, guided walk on ice with no group around you — timed for light, not for a schedule.",
      is: "Hæg, leiðsögð ganga á ís án hóps í kringum þig — miðuð við ljósið, ekki við tímaáætlun."
    }
  },
  {
    id: "lagoon",
    scene: "night",
    name: { en: "A quiet lagoon soak", is: "Kyrr stund í lóni" },
    blurb: {
      en: "A reserved hour in warm water, after the day has thinned. Not tied to any named spa.",
      is: "Frátekin stund í volgu vatni, þegar deginum hefur slotað. Óháð nafngreindum baðstöðum."
    }
  },
  {
    id: "table",
    scene: "lodge",
    name: { en: "A chef at the house", is: "Kokkur á húsinu" },
    blurb: {
      en: "A private table in your villa, built around Icelandic produce and the rhythm of the evening.",
      is: "Einkaborð í villunni, byggt utan um íslenskt hráefni og takt kvöldsins."
    }
  },
  {
    id: "highlands-day",
    scene: "highlands",
    name: { en: "Highlands by air", is: "Hálendið úr lofti" },
    blurb: {
      en: "A carefully planned day into the interior, when weather allows, and a return before dusk.",
      is: "Vandlega skipulagður dagur inn á hálendið, þegar veður leyfir, og heimkoma fyrir rökkur."
    }
  },
  {
    id: "lights",
    scene: "hero",
    name: { en: "A night for the lights", is: "Nótt til ljósa" },
    blurb: {
      en: "A patient, private vigil when the sky is clear — no chase, no convoy, no spectacle.",
      is: "Þolinmóð vaka í næði þegar himinn er heiðskír — engin elting, engin fylgd, engin sýning."
    }
  },
  {
    id: "horses",
    scene: "moss",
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
