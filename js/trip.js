/* Public trip facts. Nothing private here: no booking numbers, stand numbers,
   costs, phone numbers, home address or names. All times are SA time. */
window.TRIP = {
  repo: "psyphin234/wc-trip-k7m3",
  branch: "main",
  stops: [
    { id: "start", name: "Centurion", kind: "home" },
    { id: "vryburg", name: "Vryburg", lat: -26.9708, lon: 24.7696, kind: "fuel", when: "Tue 15 Dec", note: "First fill at Mam's Food, about 400 km from home." },
    { id: "redsands", name: "Red Sands, Kuruman", short: "Red Sands", lat: -27.5106, lon: 23.3041, kind: "night", nights: "15 to 17 Dec", side: "right", note: "Camping, two nights." },
    { id: "olifantshoek", name: "Olifantshoek", lat: -27.9306, lon: 22.7381, kind: "fuel", opt: true, when: "Thu 17 Dec", note: "Optional top-up if the tank is low." },
    { id: "upington", name: "Upington", lat: -28.4478, lon: 21.2561, kind: "fuel", when: "Thu 17 Dec", note: "Fill up." },
    { id: "kakamas", name: "Kakamas", lat: -28.752, lon: 20.6439, kind: "night", nights: "17 to 19 Dec", side: "right", note: "Hotel, two nights. Augrabies Falls day trip on the 18th." },
    { id: "kakamasfuel", name: "Kakamas town", short: "Kakamas", lat: -28.774, lon: 20.613, kind: "fuel", when: "Sat 19 Dec", note: "Fill up before the long day to the coast." },
    { id: "pofadder", name: "Pofadder", lat: -29.1275, lon: 19.3917, kind: "fuel", opt: true, when: "Sat 19 Dec", note: "Optional. The only town between Kakamas and Springbok." },
    { id: "springbok", name: "Springbok", lat: -29.6657, lon: 17.8964, kind: "fuel", when: "Sat 19 Dec", note: "Fill the tank and both 20 L jerry cans. No pump at Hondeklip Bay." },
    { id: "skilpad", name: "Skilpad, Namaqua NP", short: "Skilpad", lat: -30.1658, lon: 17.7981, kind: "permit", when: "Sat 19 Dec", note: "Stop at the Skilpad office (open 07:30 to 16:00) to collect the Caracal Eco Route permit for the park road to the coast." },
    { id: "hondeklip", name: "Hondeklip Bay", short: "Hondeklip", lat: -30.3177, lon: 17.2786, kind: "night", nights: "19 to 21 Dec", side: "left", note: "Two nights. No fuel pump here: top up from the jerry cans before leaving." },
    { id: "waterval", name: "Waterval beach camp", short: "Waterval", lat: -31.0978, lon: 17.7298, kind: "night", nights: "21 to 23 Dec", side: "left", note: "Off-grid beach camp. Little or no signal. We might stay until the 24th." },
    { id: "lutzville", name: "Lutzville", lat: -31.558, lon: 18.352, kind: "fuel", when: "Wed 23 Dec", note: "Fill up at the R362/R363 crossing." },
    { id: "lamberts", name: "Lambert's Bay", lat: -32.1337, lon: 18.3058, kind: "town", when: "Wed 23 Dec", note: "Midday stop on the way to Yzerfontein." },
    { id: "elands", name: "Elands Bay", lat: -32.3131, lon: 18.3558, kind: "town" },
    { id: "velddrif", name: "Velddrif", lat: -32.7746, lon: 18.1639, kind: "fuel", opt: true, when: "Wed 23 Dec", note: "Optional top-up." },
    { id: "yzerfontein", name: "Yzerfontein", lat: -33.3385, lon: 18.1623, kind: "night", nights: "23 Dec to 3 Jan", side: "left", note: "Caravan park for Christmas and New Year." }
  ],
  sideTrips: [
    { name: "Riemvasmaak", lat: -28.4504, lon: 20.3090, note: "Day trip from Kakamas, Fri 18 Dec: first stop" },
    { name: "Blouputs", lat: -28.5493, lon: 20.1871, note: "Day trip from Kakamas, Fri 18 Dec: on the way to Augrabies" },
    { name: "Augrabies Falls", lat: -28.5917, lon: 20.3383, note: "Day trip from Kakamas, Fri 18 Dec: last stop before Kakamas" }
  ],
  // Fri 18 Dec day trip, drawn dotted: Kakamas, Riemvasmaak, Blouputs, Augrabies Falls, back to Kakamas.
  // Road route from OSRM (OpenStreetMap data), Riemvasmaak to Blouputs on Blouputs Road, about 143 km.
  dayTrip: [[-28.752,20.6439],[-28.7501,20.6345],[-28.7502,20.6281],[-28.7513,20.6251],[-28.7501,20.6235],[-28.7495,20.6174],[-28.7444,20.6083],[-28.7431,20.5989],[-28.7378,20.5979],[-28.7067,20.5865],[-28.704,20.583],[-28.6725,20.5239],[-28.6682,20.4881],[-28.6618,20.4776],[-28.6612,20.4752],[-28.6574,20.4727],[-28.6524,20.4563],[-28.6481,20.4494],[-28.643,20.4521],[-28.6092,20.4574],[-28.5963,20.4576],[-28.5925,20.4561],[-28.5855,20.4493],[-28.5806,20.4425],[-28.5743,20.4383],[-28.5683,20.4322],[-28.55,20.4174],[-28.5382,20.4044],[-28.5222,20.3779],[-28.5211,20.3714],[-28.5159,20.3578],[-28.5085,20.3451],[-28.5058,20.3378],[-28.4965,20.3351],[-28.4795,20.3257],[-28.4728,20.3237],[-28.4642,20.3238],[-28.4547,20.3214],[-28.452,20.311],[-28.4495,20.309],[-28.4539,20.2971],[-28.4526,20.2916],[-28.4565,20.289],[-28.4596,20.2817],[-28.4654,20.28],[-28.4663,20.2788],[-28.4664,20.2701],[-28.4642,20.2622],[-28.4662,20.2577],[-28.4678,20.2567],[-28.4706,20.2571],[-28.4714,20.2559],[-28.4718,20.2528],[-28.4676,20.2463],[-28.4687,20.242],[-28.4707,20.2398],[-28.4704,20.2379],[-28.4724,20.2364],[-28.4742,20.2318],[-28.4777,20.2349],[-28.4792,20.235],[-28.4803,20.2328],[-28.4822,20.2326],[-28.4826,20.23],[-28.4841,20.2303],[-28.4897,20.2254],[-28.4942,20.218],[-28.4972,20.2173],[-28.4982,20.2189],[-28.5018,20.2154],[-28.5031,20.2122],[-28.5046,20.2011],[-28.5044,20.1913],[-28.5078,20.1906],[-28.5119,20.1862],[-28.516,20.1847],[-28.5202,20.1852],[-28.5213,20.1911],[-28.5236,20.1901],[-28.5257,20.1912],[-28.5271,20.1893],[-28.5326,20.1897],[-28.5392,20.1866],[-28.552,20.1874],[-28.5704,20.2001],[-28.5839,20.2046],[-28.5953,20.2107],[-28.6139,20.2169],[-28.6114,20.2287],[-28.6297,20.3171],[-28.629,20.3202],[-28.6206,20.332],[-28.6291,20.341],[-28.623,20.3475],[-28.6164,20.3493],[-28.6047,20.3424],[-28.5986,20.3422],[-28.593,20.3366],[-28.5922,20.3369],[-28.5926,20.3375],[-28.5921,20.3365],[-28.593,20.3366],[-28.5986,20.3422],[-28.6047,20.3424],[-28.6164,20.3493],[-28.623,20.3475],[-28.628,20.3422],[-28.6297,20.3419],[-28.6447,20.3541],[-28.6487,20.3604],[-28.6753,20.4249],[-28.7112,20.4914],[-28.7144,20.4945],[-28.7196,20.4971],[-28.7247,20.5023],[-28.7363,20.5115],[-28.7597,20.535],[-28.7582,20.5578],[-28.7621,20.5913],[-28.7632,20.5965],[-28.7681,20.604],[-28.7696,20.6142],[-28.7651,20.6189],[-28.7526,20.6235],[-28.751,20.6256],[-28.7501,20.6345],[-28.752,20.6439]],
  // The way home: set showHome to false to hide it
  showHome: true,
  // The way home on the N1 in three days, drawn dashed. Road route from OSRM (OpenStreetMap data),
  // ending at the public route start, not at home.
  homeRoute: [[-33.3385,18.1623],[-33.3437,18.167],[-33.334,18.2402],[-33.4526,18.3092],[-33.4878,18.3235],[-33.6285,18.4392],[-33.6652,18.4564],[-33.7258,18.4558],[-33.7245,18.5459],[-33.8065,18.5477],[-33.8495,18.5327],[-33.8835,18.5319],[-33.8909,18.5485],[-33.8845,18.5887],[-33.8882,18.6267],[-33.8677,18.6801],[-33.8376,18.7278],[-33.7832,18.9459],[-33.742,19.0057],[-33.7455,19.0608],[-33.7316,19.0791],[-33.7342,19.1087],[-33.7268,19.1229],[-33.7234,19.1797],[-33.7196,19.1912],[-33.6993,19.2083],[-33.7046,19.2559],[-33.6785,19.2836],[-33.6554,19.2891],[-33.634,19.3239],[-33.6345,19.3914],[-33.6153,19.5077],[-33.5611,19.5109],[-33.5288,19.5437],[-33.5047,19.5818],[-33.4787,19.6859],[-33.4417,19.7074],[-33.4355,19.72],[-33.4137,19.7327],[-33.4093,19.7608],[-33.4049,19.7565],[-33.3978,19.764],[-33.3954,19.7939],[-33.405,19.8998],[-33.401,19.9235],[-33.364,19.9625],[-33.2708,20.1352],[-33.2569,20.2089],[-33.2632,20.2682],[-33.2461,20.377],[-33.2279,20.5655],[-33.2192,20.604],[-33.1996,20.6349],[-33.182,20.7112],[-33.1826,20.8165],[-33.1939,20.8341],[-33.1966,20.8592],[-33.177,20.9793],[-33.1389,21.1264],[-33.1246,21.2144],[-33.122,21.3364],[-33.1103,21.3807],[-33.0931,21.5729],[-33.0732,21.5873],[-33.026,21.6506],[-33.0032,21.6601],[-32.992,21.678],[-32.9587,21.7005],[-32.932,21.7344],[-32.8736,21.916],[-32.8583,21.945],[-32.8154,21.9672],[-32.7734,21.9753],[-32.7402,22.0045],[-32.6974,22.0677],[-32.6252,22.144],[-32.5771,22.2239],[-32.5096,22.2995],[-32.362,22.5449],[-32.3646,22.5661],[-32.3596,22.5823],[-32.3328,22.5838],[-32.2333,22.8029],[-32.2066,22.848],[-32.1589,22.8764],[-32.0679,22.964],[-32.0449,22.9729],[-32.0238,23.0071],[-31.99,23.0128],[-31.9372,23.0362],[-31.9066,23.0526],[-31.8909,23.069],[-31.8829,23.1026],[-31.8857,23.2252],[-31.8093,23.365],[-31.7264,23.4373],[-31.6663,23.4637],[-31.5101,23.6172],[-31.4741,23.8018],[-31.4496,23.8509],[-31.4447,23.8821],[-31.4146,23.9275],[-31.4093,23.9528],[-31.3806,23.9884],[-31.3319,24.1001],[-31.2961,24.143],[-31.2195,24.2639],[-31.1571,24.3293],[-31.1122,24.3949],[-31.0727,24.4355],[-31.071,24.4505],[-31.0203,24.5504],[-30.9847,24.6019],[-30.9009,24.8117],[-30.7629,25.0468],[-30.7364,25.081],[-30.7249,25.0842],[-30.727,25.0957],[-30.7092,25.1048],[-30.6869,25.1542],[-30.6503,25.2035],[-30.6165,25.289],[-30.6173,25.3659],[-30.5904,25.4052],[-30.5325,25.5364],[-30.5069,25.5681],[-30.4261,25.6365],[-30.3998,25.6715],[-30.3457,25.6938],[-30.2879,25.727],[-30.2616,25.7305],[-30.209,25.7219],[-30.1758,25.7316],[-29.9371,25.8349],[-29.8532,25.8887],[-29.7783,25.9501],[-29.6398,25.9975],[-29.5153,26.0859],[-29.4337,26.1171],[-29.396,26.1383],[-29.1932,26.193],[-29.1226,26.1626],[-29.0978,26.1659],[-29.0734,26.1829],[-29.0576,26.2061],[-29.0435,26.2127],[-29.0237,26.2562],[-28.9794,26.2834],[-28.9526,26.3919],[-28.8816,26.4957],[-28.8137,26.6709],[-28.7681,26.7269],[-28.7148,26.7773],[-28.6083,26.9345],[-28.5657,26.9582],[-28.5496,26.979],[-28.4841,27.0028],[-28.4676,27.0315],[-28.4044,27.0353],[-28.341,27.0658],[-28.2815,27.0651],[-28.2575,27.0757],[-28.2472,27.0883],[-28.2243,27.0889],[-28.1599,27.117],[-28.1134,27.1249],[-28.0764,27.1502],[-27.978,27.1903],[-27.9636,27.1883],[-27.9102,27.2061],[-27.6944,27.2372],[-27.6681,27.2538],[-27.6365,27.2481],[-27.5543,27.2856],[-27.2605,27.4908],[-27.1969,27.5011],[-27.0001,27.5688],[-26.9089,27.6149],[-26.7502,27.6755],[-26.6688,27.7203],[-26.6185,27.7778],[-26.5671,27.802],[-26.4868,27.8162],[-26.4115,27.8839],[-26.3704,27.8991],[-26.3336,27.9338],[-26.309,27.944],[-26.2693,27.9491],[-26.2586,27.9617],[-26.2624,27.9842],[-26.2357,28.0178],[-26.2137,28.0236],[-26.2101,28.0307],[-26.1862,28.0276],[-26.1677,28.0546],[-26.1469,28.0579],[-26.1366,28.069],[-26.0492,28.0943],[-26.0381,28.1068],[-25.9443,28.1377],[-25.8994,28.1627],[-25.8557,28.1744],[-25.839,28.1849],[-25.8782,28.169]],
  homeKm: 1523,
  homeArrive: "5 Jan",
  // Overnight stops on the way home (map markers, strip and weather only)
  homeStops: [
    { id: "threesisters", name: "Three Sisters", lat: -31.886, lon: 23.09, kind: "night", nights: "3 Jan", side: "right", note: "One night on a Karoo farm near the N1, about 620 km from Yzerfontein." },
    { id: "bloemfontein", name: "Bloemfontein", lat: -29.117, lon: 26.215, kind: "night", nights: "4 Jan", side: "right", note: "One night in a hotel, about 440 km from home." }
  ],
  // Fuel and leg-stretch stops on the way home (map markers only). Town positions are approximate.
  homePlaces: [
    { id: "matjiesfontein", name: "Matjiesfontein", lat: -33.231, lon: 20.582, kind: "town", when: "Sun 3 Jan", note: "Ice cream stop in the old railway village, if there's time." },
    { id: "beaufortwest", name: "Beaufort West", lat: -32.357, lon: 22.583, kind: "fuel", when: "Sun 3 Jan", note: "Fuel and lunch." },
    { id: "colesberg", name: "Colesberg", lat: -30.7194, lon: 25.0972, kind: "fuel", when: "Mon 4 Jan", note: "Fuel stop." },
    { id: "gariep", name: "Gariep Dam", lat: -30.623, lon: 25.507, kind: "town", when: "Mon 4 Jan", note: "A look at the dam wall, a short detour off the N1, if there's time." },
    { id: "navalhill", name: "Naval Hill", lat: -29.094, lon: 26.232, kind: "town", side: "left", when: "Tue 5 Jan", note: "Game reserve on the hill above Bloemfontein, in the morning before we drive." },
    { id: "kroonstad", name: "Kroonstad", lat: -27.66, lon: 27.235, kind: "fuel", when: "Tue 5 Jan", note: "Fuel and lunch." }
  ],
  // Planned drives [leave, arrive, from stop, to stop]; between drives we are at the last "to" stop
  drives: [
    ["2026-12-15T07:00", "2026-12-15T15:00", "start", "redsands"],
    ["2026-12-17T13:30", "2026-12-17T18:30", "redsands", "kakamas"],
    ["2026-12-19T07:30", "2026-12-19T16:30", "kakamas", "hondeklip"],
    ["2026-12-21T10:00", "2026-12-21T14:00", "hondeklip", "waterval"],
    ["2026-12-23T08:30", "2026-12-23T12:15", "waterval", "lamberts"],
    ["2026-12-23T15:00", "2026-12-23T17:30", "lamberts", "yzerfontein"]
  ],
  // The way home: one drive per day, as fractions of the home route.
  // Each drive but the last ends at the homeStops entry with the same position in the list.
  homeDrives: [
    ["2027-01-03T07:00", "2027-01-03T17:00", 0, 0.4],
    ["2027-01-04T08:30", "2027-01-04T15:30", 0.4, 0.7044],
    ["2027-01-05T09:30", "2027-01-05T16:30", 0.7044, 1]
  ],
  days: [
    { d: "2026-12-15", wx: "redsands", n: 1, title: "Centurion to Red Sands", km: 561, hrs: "about 7 h", legs: ["Day 1"], text: "N14 through Vryburg and Kuruman.", night: "Red Sands, Kuruman (camping)" },
    { d: "2026-12-16", wx: "redsands", n: 2, title: "Rest day at Red Sands", text: "Pool, play area and a slow day.", night: "Red Sands", at: "redsands" },
    { d: "2026-12-17", wx: "kakamas", n: 3, title: "Red Sands to Kakamas", km: 326, hrs: "about 4 h", legs: ["Day 3"], text: "N14 through Upington. Arriving in the early evening.", night: "Kakamas" },
    { d: "2026-12-18", wx: "kakamas", n: 4, title: "Riemvasmaak, Blouputs and Augrabies", km: 143, hrs: "about 2.5 h driving, plus stops", dayTrip: true, text: "Day trip from Kakamas: out to Riemvasmaak, down Blouputs Road to Blouputs on the river, on to Augrabies Falls, and back to Kakamas for the night. Lots of gravel.", night: "Kakamas", at: "kakamas" },
    { d: "2026-12-19", wx: "hondeklip", n: 5, title: "Kakamas to Hondeklip Bay", km: 466, hrs: "about 7.5 h", legs: ["Day 5"], text: "Pofadder and Springbok, then Skilpad in the Namaqua National Park and about 95 km of gravel to the sea.", night: "Hondeklip Bay" },
    { d: "2026-12-20", wx: "hondeklip", n: 6, title: "Hondeklip Bay", text: "A crayfish day off the rocks.", night: "Hondeklip Bay", at: "hondeklip" },
    { d: "2026-12-21", wx: "waterval", n: 7, title: "Coast road to Waterval", km: 113, hrs: "3 to 4 h", legs: ["Day 7"], text: "Through the Namaqua NP coastal section past Groenriviermond. Off-grid beach camp: expect no signal until the 23rd at least. We might stay another night, leaving by the 24th at the latest.", night: "Waterval beach camp" },
    { d: "2026-12-22", wx: "waterval", n: 8, title: "Beach day at Waterval", text: "Wind, sand and sea.", night: "Waterval beach camp", at: "waterval" },
    { d: "2026-12-23", wx: "yzerfontein", n: 9, title: "Waterval to Yzerfontein", km: 358, hrs: "about 6.5 h", legs: ["Day 9a", "Day 9b"], text: "A midday stop in Lambert's Bay, then Elands Bay, Velddrif and the R27. Arriving about 17:30.", night: "Yzerfontein" },
    { d: "2026-12-24", wx: "yzerfontein", to: "2027-01-02", n: "10 to 19", title: "Yzerfontein", text: "Christmas by the sea, and crayfish days on 26 Dec and 2 Jan.", night: "Yzerfontein", at: "yzerfontein" },
    { d: "2027-01-03", wx: "threesisters", n: 20, title: "Yzerfontein to Three Sisters", km: 623, hrs: "about 10 h with stops", text: "The R27 to Cape Town, then the N1 through the Huguenot Tunnel and into the Karoo. Maybe ice cream at Matjiesfontein, then fuel and lunch in Beaufort West.", night: "Karoo farm near Three Sisters", home: true },
    { d: "2027-01-04", wx: "bloemfontein", n: 21, title: "Three Sisters to Bloemfontein", km: 459, hrs: "about 7 h with stops", text: "The N1 through Colesberg for fuel, with a look at the Gariep Dam wall if there's time. Arriving mid-afternoon.", night: "Bloemfontein", home: true },
    { d: "2027-01-05", n: 22, title: "Bloemfontein to home", km: 441, hrs: "about 7 h with stops", text: "Naval Hill in the morning to look for animals, then the N1 with fuel and lunch in Kroonstad.", night: "Home", home: true }
  ]
};
