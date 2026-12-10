/* Public trip facts. Nothing private here: no booking numbers, stand numbers,
   costs, phone numbers, home address or names. All times are SA time. */
window.TRIP = {
  repo: "psyphin234/wc-trip-k7m3",
  branch: "main",
  stops: [
    { id: "start", name: "Centurion", kind: "home" },
    { id: "vryburg", name: "Vryburg", lat: -26.9708, lon: 24.7696, kind: "town" },
    { id: "redsands", name: "Red Sands, Kuruman", short: "Red Sands", lat: -27.5106, lon: 23.3041, kind: "night", nights: "15 to 17 Dec", side: "right" },
    { id: "upington", name: "Upington", lat: -28.4478, lon: 21.2561, kind: "town" },
    { id: "kakamas", name: "Kakamas", lat: -28.752, lon: 20.6439, kind: "night", nights: "17 to 19 Dec", side: "right" },
    { id: "springbok", name: "Springbok", lat: -29.6657, lon: 17.8964, kind: "town" },
    { id: "skilpad", name: "Skilpad, Namaqua NP", lat: -30.1658, lon: 17.7981, kind: "town" },
    { id: "hondeklip", name: "Hondeklip Bay", short: "Hondeklip", lat: -30.3177, lon: 17.2786, kind: "night", nights: "19 to 21 Dec", side: "left" },
    { id: "waterval", name: "Waterval beach camp", short: "Waterval", lat: -31.0978, lon: 17.7298, kind: "night", nights: "21 to 23 Dec", side: "left" },
    { id: "lamberts", name: "Lambert's Bay", lat: -32.1337, lon: 18.3058, kind: "town" },
    { id: "elands", name: "Elands Bay", lat: -32.3131, lon: 18.3558, kind: "town" },
    { id: "yzerfontein", name: "Yzerfontein", lat: -33.3385, lon: 18.1623, kind: "night", nights: "23 Dec to 3 Jan", side: "left" }
  ],
  sideTrips: [
    { name: "Augrabies Falls", lat: -28.5917, lon: 20.3383, note: "Day trip from Kakamas, Fri 18 Dec" }
  ],
  // The way home is hidden until it is planned: set showHome to true to show it again
  showHome: false,
  // Indicative way home: not planned, drawn dashed
  homeRoute: [[-33.3385, 18.1623], [-30.9688, 22.1291], [-29.6689, 22.7488], [-28.7435, 24.7626], [-25.87, 28.19]],
  homeKm: 1515,
  // Planned drives [leave, arrive, from stop, to stop]; between drives we are at the last "to" stop
  drives: [
    ["2026-12-15T07:00", "2026-12-15T15:00", "start", "redsands"],
    ["2026-12-17T13:30", "2026-12-17T18:30", "redsands", "kakamas"],
    ["2026-12-19T07:30", "2026-12-19T16:30", "kakamas", "hondeklip"],
    ["2026-12-21T10:00", "2026-12-21T14:00", "hondeklip", "waterval"],
    ["2026-12-23T08:30", "2026-12-23T12:15", "waterval", "lamberts"],
    ["2026-12-23T15:00", "2026-12-23T17:30", "lamberts", "yzerfontein"]
  ],
  // Rough guess for the way home: two driving days, fraction of the home route
  homeDrives: [
    ["2027-01-03T07:00", "2027-01-03T18:00", 0, 0.55],
    ["2027-01-04T07:00", "2027-01-04T16:00", 0.55, 1]
  ],
  days: [
    { d: "2026-12-15", n: 1, title: "Centurion to Red Sands", km: 561, hrs: "about 7 h", legs: ["Day 1"], text: "N14 through Vryburg and Kuruman. Dinner at the Red Sands restaurant.", night: "Red Sands, Kuruman (camping)" },
    { d: "2026-12-16", n: 2, title: "Rest day at Red Sands", text: "Pool, play area and a braai: chicken sosaties and mielies.", night: "Red Sands", at: "redsands" },
    { d: "2026-12-17", n: 3, title: "Red Sands to Kakamas", km: 326, hrs: "about 4 h", legs: ["Day 3"], text: "N14 through Upington. Arriving in the early evening.", night: "Kakamas" },
    { d: "2026-12-18", n: 4, title: "Augrabies Falls", text: "Day trip to the falls, and maybe the Riemvasmaak hot springs on the gravel.", night: "Kakamas", at: "kakamas" },
    { d: "2026-12-19", n: 5, title: "Kakamas to Hondeklip Bay", km: 466, hrs: "about 7.5 h", legs: ["Day 5"], text: "Pofadder and Springbok, then Skilpad in the Namaqua National Park and about 95 km of gravel to the sea.", night: "Hondeklip Bay" },
    { d: "2026-12-20", n: 6, title: "Hondeklip Bay", text: "Coffee at The Shack, lunch at Dop en Kreef, and a crayfish day off the rocks.", night: "Hondeklip Bay", at: "hondeklip" },
    { d: "2026-12-21", n: 7, title: "Coast road to Waterval", km: 113, hrs: "3 to 4 h", legs: ["Day 7"], text: "Through the Namaqua NP coastal section past Groenriviermond. Off-grid beach camp: expect no signal until the 23rd.", night: "Waterval beach camp" },
    { d: "2026-12-22", n: 8, title: "Beach day at Waterval", text: "Wind, sand and a braai: lamb chops and roosterkoek.", night: "Waterval beach camp", at: "waterval" },
    { d: "2026-12-23", n: 9, title: "Waterval to Yzerfontein", km: 358, hrs: "about 6.5 h", legs: ["Day 9a", "Day 9b"], text: "Lunch at Muisbosskerm in Lambert's Bay at 12:30, then Elands Bay, Velddrif and the R27. Arriving about 17:30.", night: "Yzerfontein" },
    { d: "2026-12-24", to: "2027-01-02", n: "10 to 19", title: "Yzerfontein", text: "Christmas by the sea, crayfish days on 26 Dec and 2 Jan, and lunch at Die Strandloper in Langebaan.", night: "Yzerfontein", at: "yzerfontein" },
    { d: "2027-01-03", n: 20, title: "Heading home", km: 1515, text: "About 1,515 km via Carnarvon, Prieska and Kimberley, with a night on the way. The route isn't fixed yet.", night: "On the way home", home: true }
  ]
};
