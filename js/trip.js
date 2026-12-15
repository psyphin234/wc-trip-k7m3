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
    { id: "lamberts", name: "Lambert's Bay", lat: -32.1337, lon: 18.3058, kind: "town", when: "Wed 23 Dec", note: "Lunch at Muisbosskerm at 12:30." },
    { id: "elands", name: "Elands Bay", lat: -32.3131, lon: 18.3558, kind: "town" },
    { id: "velddrif", name: "Velddrif", lat: -32.7746, lon: 18.1639, kind: "fuel", opt: true, when: "Wed 23 Dec", note: "Optional top-up." },
    { id: "yzerfontein", name: "Yzerfontein", lat: -33.3385, lon: 18.1623, kind: "night", nights: "23 Dec to 9 Jan", side: "left", note: "Caravan park for Christmas and New Year." }
  ],
  sideTrips: [
    { name: "Augrabies Falls", lat: -28.5917, lon: 20.3383, note: "Day trip from Kakamas, Fri 18 Dec" }
  ],
  // The way home: set showHome to false to hide it
  showHome: true,
  // Rough plan for the way home on the N1, drawn dashed. Road route from OSRM (OpenStreetMap data),
  // ending at the public route start, not at home.
  homeRoute: [[-33.3385,18.1623],[-33.3437,18.167],[-33.334,18.2402],[-33.4526,18.3092],[-33.4878,18.3235],[-33.6285,18.4392],[-33.6652,18.4564],[-33.7258,18.4558],[-33.7245,18.5459],[-33.8065,18.5477],[-33.8495,18.5327],[-33.8835,18.5319],[-33.8909,18.5485],[-33.8845,18.5887],[-33.8882,18.6267],[-33.8677,18.6801],[-33.8376,18.7278],[-33.7832,18.9459],[-33.742,19.0057],[-33.7455,19.0608],[-33.7316,19.0791],[-33.7342,19.1087],[-33.7268,19.1229],[-33.7234,19.1797],[-33.7196,19.1912],[-33.6993,19.2083],[-33.7046,19.2559],[-33.6785,19.2836],[-33.6554,19.2891],[-33.634,19.3239],[-33.6345,19.3914],[-33.6153,19.5077],[-33.5611,19.5109],[-33.5288,19.5437],[-33.5047,19.5818],[-33.4787,19.6859],[-33.4417,19.7074],[-33.4355,19.72],[-33.4137,19.7327],[-33.4093,19.7608],[-33.4049,19.7565],[-33.3978,19.764],[-33.3954,19.7939],[-33.405,19.8998],[-33.401,19.9235],[-33.364,19.9625],[-33.2708,20.1352],[-33.2569,20.2089],[-33.2632,20.2682],[-33.2461,20.377],[-33.2279,20.5655],[-33.2192,20.604],[-33.1996,20.6349],[-33.182,20.7112],[-33.1826,20.8165],[-33.1939,20.8341],[-33.1966,20.8592],[-33.177,20.9793],[-33.1389,21.1264],[-33.1246,21.2144],[-33.122,21.3364],[-33.1103,21.3807],[-33.0931,21.5729],[-33.0732,21.5873],[-33.026,21.6506],[-33.0032,21.6601],[-32.992,21.678],[-32.9587,21.7005],[-32.932,21.7344],[-32.8736,21.916],[-32.8583,21.945],[-32.8154,21.9672],[-32.7734,21.9753],[-32.7402,22.0045],[-32.6974,22.0677],[-32.6252,22.144],[-32.5771,22.2239],[-32.5096,22.2995],[-32.362,22.5449],[-32.3646,22.5661],[-32.3596,22.5823],[-32.3328,22.5838],[-32.2333,22.8029],[-32.2066,22.848],[-32.1589,22.8764],[-32.0679,22.964],[-32.0449,22.9729],[-32.0238,23.0071],[-31.99,23.0128],[-31.9372,23.0362],[-31.9066,23.0526],[-31.8909,23.069],[-31.8829,23.1026],[-31.8857,23.2252],[-31.8093,23.365],[-31.7264,23.4373],[-31.6663,23.4637],[-31.5101,23.6172],[-31.4741,23.8018],[-31.4496,23.8509],[-31.4447,23.8821],[-31.4146,23.9275],[-31.4093,23.9528],[-31.3806,23.9884],[-31.3319,24.1001],[-31.2961,24.143],[-31.2195,24.2639],[-31.1571,24.3293],[-31.1122,24.3949],[-31.0727,24.4355],[-31.071,24.4505],[-31.0203,24.5504],[-30.9847,24.6019],[-30.9009,24.8117],[-30.7629,25.0468],[-30.7364,25.081],[-30.7249,25.0842],[-30.727,25.0957],[-30.7092,25.1048],[-30.6869,25.1542],[-30.6503,25.2035],[-30.6165,25.289],[-30.6173,25.3659],[-30.5904,25.4052],[-30.5325,25.5364],[-30.5069,25.5681],[-30.4261,25.6365],[-30.3998,25.6715],[-30.3457,25.6938],[-30.2879,25.727],[-30.2616,25.7305],[-30.209,25.7219],[-30.1758,25.7316],[-29.9371,25.8349],[-29.8532,25.8887],[-29.7783,25.9501],[-29.6398,25.9975],[-29.5153,26.0859],[-29.4337,26.1171],[-29.396,26.1383],[-29.1932,26.193],[-29.1226,26.1626],[-29.0978,26.1659],[-29.0734,26.1829],[-29.0576,26.2061],[-29.0435,26.2127],[-29.0237,26.2562],[-28.9794,26.2834],[-28.9526,26.3919],[-28.8816,26.4957],[-28.8137,26.6709],[-28.7681,26.7269],[-28.7148,26.7773],[-28.6083,26.9345],[-28.5657,26.9582],[-28.5496,26.979],[-28.4841,27.0028],[-28.4676,27.0315],[-28.4044,27.0353],[-28.341,27.0658],[-28.2815,27.0651],[-28.2575,27.0757],[-28.2472,27.0883],[-28.2243,27.0889],[-28.1599,27.117],[-28.1134,27.1249],[-28.0764,27.1502],[-27.978,27.1903],[-27.9636,27.1883],[-27.9102,27.2061],[-27.6944,27.2372],[-27.6681,27.2538],[-27.6365,27.2481],[-27.5543,27.2856],[-27.2605,27.4908],[-27.1969,27.5011],[-27.0001,27.5688],[-26.9089,27.6149],[-26.7502,27.6755],[-26.6688,27.7203],[-26.6185,27.7778],[-26.5671,27.802],[-26.4868,27.8162],[-26.4115,27.8839],[-26.3704,27.8991],[-26.3336,27.9338],[-26.309,27.944],[-26.2693,27.9491],[-26.2586,27.9617],[-26.2624,27.9842],[-26.2357,28.0178],[-26.2137,28.0236],[-26.2101,28.0307],[-26.1862,28.0276],[-26.1677,28.0546],[-26.1469,28.0579],[-26.1366,28.069],[-26.0492,28.0943],[-26.0381,28.1068],[-25.9443,28.1377],[-25.8994,28.1627],[-25.8557,28.1744],[-25.839,28.1849],[-25.8782,28.169]],
  homeKm: 1518,
  homeArrive: "10 Jan",
  // Overnight stops on the way home (map markers, strip and weather only)
  homeStops: [
    { id: "colesberg", name: "Colesberg", lat: -30.7194, lon: 25.0972, kind: "night", nights: "9 Jan", side: "right", note: "Rough plan: one night on the N1, about 850 km from Yzerfontein and 670 km from home." }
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
  // Rough guess for the way home: two driving days, fraction of the home route (Colesberg is at 0.558)
  homeDrives: [
    ["2027-01-09T06:30", "2027-01-09T17:30", 0, 0.558],
    ["2027-01-10T07:30", "2027-01-10T16:00", 0.558, 1]
  ],
  days: [
    { d: "2026-12-15", wx: "redsands", n: 1, title: "Centurion to Red Sands", km: 561, hrs: "about 7 h", legs: ["Day 1"], text: "N14 through Vryburg and Kuruman. Dinner at the Red Sands restaurant.", night: "Red Sands, Kuruman (camping)" },
    { d: "2026-12-16", wx: "redsands", n: 2, title: "Rest day at Red Sands", text: "Pool, play area and a braai: chicken sosaties and mielies.", night: "Red Sands", at: "redsands" },
    { d: "2026-12-17", wx: "kakamas", n: 3, title: "Red Sands to Kakamas", km: 326, hrs: "about 4 h", legs: ["Day 3"], text: "N14 through Upington. Arriving in the early evening.", night: "Kakamas" },
    { d: "2026-12-18", wx: "kakamas", n: 4, title: "Augrabies Falls", text: "Day trip to the falls, and maybe the Riemvasmaak hot springs on the gravel.", night: "Kakamas", at: "kakamas" },
    { d: "2026-12-19", wx: "hondeklip", n: 5, title: "Kakamas to Hondeklip Bay", km: 466, hrs: "about 7.5 h", legs: ["Day 5"], text: "Pofadder and Springbok, then Skilpad in the Namaqua National Park and about 95 km of gravel to the sea.", night: "Hondeklip Bay" },
    { d: "2026-12-20", wx: "hondeklip", n: 6, title: "Hondeklip Bay", text: "Coffee at The Shack, lunch at Dop en Kreef, and a crayfish day off the rocks.", night: "Hondeklip Bay", at: "hondeklip" },
    { d: "2026-12-21", wx: "waterval", n: 7, title: "Coast road to Waterval", km: 113, hrs: "3 to 4 h", legs: ["Day 7"], text: "Through the Namaqua NP coastal section past Groenriviermond. Off-grid beach camp: expect no signal until the 23rd at least. We might stay another night, leaving by the 24th at the latest.", night: "Waterval beach camp" },
    { d: "2026-12-22", wx: "waterval", n: 8, title: "Beach day at Waterval", text: "Wind, sand and a braai: lamb chops and roosterkoek.", night: "Waterval beach camp", at: "waterval" },
    { d: "2026-12-23", wx: "yzerfontein", n: 9, title: "Waterval to Yzerfontein", km: 358, hrs: "about 6.5 h", legs: ["Day 9a", "Day 9b"], text: "Lunch at Muisbosskerm in Lambert's Bay at 12:30, then Elands Bay, Velddrif and the R27. Arriving about 17:30.", night: "Yzerfontein" },
    { d: "2026-12-24", wx: "yzerfontein", to: "2027-01-08", n: "10 to 25", title: "Yzerfontein", text: "Christmas by the sea, crayfish days on 26 Dec and 2 Jan, and lunch at Die Strandloper in Langebaan.", night: "Yzerfontein", at: "yzerfontein" },
    { d: "2027-01-09", wx: "colesberg", n: 26, title: "Yzerfontein to Colesberg", km: 850, hrs: "about 11 h", text: "The R27 to Cape Town, then the N1 through the Huguenot Tunnel, Laingsburg, Beaufort West and Three Sisters. The long day. A rough plan, not booked.", night: "Colesberg", home: true },
    { d: "2027-01-10", n: 27, title: "Colesberg to home", km: 668, hrs: "about 8.5 h", text: "The N1 through Bloemfontein, Kroonstad and Johannesburg.", night: "Home", home: true }
  ]
};
