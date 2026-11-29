// Data for THE WORLD — Sunday 29 November 2026.
// Every story below happened, or was first reported, on 29 November 2026.
// Sources and times are as researched; pending outcomes stay in NOT YET.

export type Status = "OFFICIAL" | "CONFIRMED" | "REPORTED" | "CLAIM";

export interface Story {
  id: number;
  region: string;
  field: string;
  status: Status;
  headline: string;
  body: string;
  why: string;
  source: string;
  time: string;
  lat: number;
  lon: number;
  place: string;
}

export interface Brief {
  id: number;
  headline: string;
  source: string;
}

export const LEADS: Story[] = [
  {
    id: 1,
    region: "Europe",
    field: "election",
    status: "CONFIRMED",
    headline: "Spain votes in snap general election",
    body: "Spain votes for 350 Congress seats, with final-week polls putting the PP on about 31–32%, the PSOE on 29–31% and Vox on about 17%. Polls close 19:00 UTC and the count begins after 20:00 UTC.",
    why: "The vote decides whether Spain gets a PP–Vox government or a PSOE-led minority, reshaping the EU's fourth-largest economy and its stance on Ukraine and migration.",
    source: "Reuters, Le Monde",
    time: "08:00–19:00 UTC",
    lat: 40.4,
    lon: -3.7,
    place: "Madrid, Spain",
  },
  {
    id: 2,
    region: "Middle East",
    field: "energy",
    status: "REPORTED",
    headline: "OPEC+ meets on 2027 output",
    body: "Ministers meet having agreed in principle to hold Q1 2027 output targets, while Iraq presses for a higher ceiling and a capacity dispute stays open.",
    why: "The decision sets the oil-supply backdrop for 2027, with Brent already at $95.44, moving fuel prices and inflation worldwide.",
    source: "Reuters",
    time: "13:00 UTC",
    lat: 48.2,
    lon: 16.4,
    place: "Vienna, Austria",
  },
  {
    id: 3,
    region: "SE Asia/Oceania",
    field: "memorial",
    status: "OFFICIAL",
    headline: "Bondi hero receives Cross of Valour",
    body: "Ahmed Al-Ahmed receives the Cross of Valour, Australia's highest bravery award and only the sixth ever given, after wrestling a rifle from a gunman.",
    why: "Only the sixth Cross of Valour ever awarded, marking rare national recognition of an ordinary bystander who stopped a mass shooting.",
    source: "Reuters",
    time: "29 Nov",
    lat: -33.9,
    lon: 151.3,
    place: "Bondi Beach, Australia",
  },
];

export const ILLUSTRATED: Story[] = [
  {
    id: 4,
    region: "SE Asia/Oceania",
    field: "security",
    status: "REPORTED",
    headline: "Philippines challenges Chinese research vessel",
    body: "Manila challenges the research vessel Tan Suo Er Hao operating without authorisation in its EEZ off Ilocos Norte, sending a coast-guard aircraft to confront it.",
    why: "The challenge tests Manila's resolve against unannounced Chinese survey activity inside its EEZ, a flashpoint in the South China Sea.",
    source: "Reuters",
    time: "05:18 UTC",
    lat: 18.2,
    lon: 120.6,
    place: "Ilocos Norte, Philippines",
  },
  {
    id: 5,
    region: "East Asia",
    field: "politics",
    status: "REPORTED",
    headline: "China says reunification “cannot be stopped”",
    body: "Beijing responds to Taiwan's local elections, in which the ruling DPP doubled the cities and counties it controls but lost the Taipei mayoral race.",
    why: "Beijing's warning frames Taiwan's local elections as a reunification question, raising cross-strait tension after the DPP's mixed result.",
    source: "Reuters",
    time: "29 Nov",
    lat: 25.0,
    lon: 121.6,
    place: "Taipei, Taiwan",
  },
  {
    id: 6,
    region: "SE Asia/Oceania",
    field: "politics",
    status: "REPORTED",
    headline: "Victoria premier-elect begins first day",
    body: "Jess Wilson, 36, begins her first day in office after the Liberal–National Coalition passed the 45-seat majority, making her Victoria's youngest premier.",
    why: "A 36-year-old first-time premier taking office after Labor's primary vote collapsed to about 18% signals a generational reset in Australia's second-largest state.",
    source: "AAP",
    time: "02:03 UTC",
    lat: -37.8,
    lon: 145.0,
    place: "Melbourne, Australia",
  },
  {
    id: 7,
    region: "Europe",
    field: "war",
    status: "REPORTED",
    headline: "Ukraine drone wave targets Moscow region",
    body: "Hundreds of drones head toward the Moscow region overnight, with 105 shot down near the capital, Mayor Sobyanin says, while Russia claims strikes on sites including Kremenchuk.",
    why: "A drone wave reaching the Moscow region shows Ukraine can still strike deep inside Russia, keeping the war's escalation risk on the front page.",
    source: "ukriotmap, Moscow mayor's office",
    time: "05:39 UTC",
    lat: 55.8,
    lon: 37.6,
    place: "Moscow region, Russia",
  },
  {
    id: 8,
    region: "Latin America",
    field: "election",
    status: "CONFIRMED",
    headline: "Ecuador votes amid El Niño floods",
    body: "Ecuador holds local elections as El Niño floods force polling stations to move in five provinces, with record rain in neighbouring Peru and 47,000 people affected.",
    why: "Voting through record El Niño floods tests whether Ecuador's democracy can function while tens of thousands are affected and ballot stations move.",
    source: "Al Jazeera, AP, Euronews",
    time: "29 Nov",
    lat: -2.2,
    lon: -79.9,
    place: "Coastal Ecuador",
  },
  {
    id: 9,
    region: "Europe",
    field: "sport",
    status: "REPORTED",
    headline: "Davis Cup final: Italy vs Spain in Bologna",
    body: "Defending champions Italy meet Spain in the Davis Cup final in Bologna, with Carlos Alcaraz expected to face Flavio Cobolli in a repeat of last year's final.",
    why: "Italy chase a fourth straight Davis Cup against an Alcaraz-led Spain in a repeat of last year's final, the biggest team-tennis match of the year.",
    source: "Tennishead, Sportradar",
    time: "14:00 UTC",
    lat: 44.5,
    lon: 11.3,
    place: "Bologna, Italy",
  },
  {
    id: 10,
    region: "Space/Tech",
    field: "science",
    status: "REPORTED",
    headline: "SpaceX Falcon 9 to launch Cygnus cargo ship to ISS",
    body: "A Falcon 9 is scheduled to launch the Cygnus NG-25 cargo ship to the ISS, carrying 11,000 lb of supplies aboard the S.S. James “Jim” A. Lovell.",
    why: "The cargo run keeps the ISS supplied and honours astronaut Jim Lovell, days after SpaceX scrubbed a military launch from the same coast.",
    source: "Spaceflight Now, NASA",
    time: "15:47 UTC",
    lat: 28.4,
    lon: -80.5,
    place: "Cape Canaveral, USA",
  },
  {
    id: 11,
    region: "North America",
    field: "economy",
    status: "REPORTED",
    headline: "Thanksgiving return travel: busiest day",
    body: "Sunday is expected to be the busiest US travel day of the Thanksgiving weekend, with the TSA expecting more than 3 million screenings and American Airlines flying 7,021 flights.",
    why: "A record 3M-plus screenings on the busiest return day stress-test US aviation after a storm-battered holiday week.",
    source: "TSA, AAA, Airlines for America",
    time: "29 Nov",
    lat: 40.7,
    lon: -74.0,
    place: "New York, USA",
  },
  {
    id: 12,
    region: "SE Asia/Oceania",
    field: "disaster",
    status: "REPORTED",
    headline: "M5.4 earthquake strikes Maluku Sea off Indonesia",
    body: "A magnitude 5.4 earthquake strikes under the Maluku Sea, 262 km north-east of Manado, with about 4,000 people feeling weak shaking and no tsunami expected.",
    why: "A shallow M5.4 undersea quake near Manado tests Indonesia's tsunami watch, even though USGS rates the damage risk low.",
    source: "USGS",
    time: "01:30 UTC",
    lat: 2.5,
    lon: 126.0,
    place: "Maluku Sea, Indonesia",
  },
  {
    id: 13,
    region: "Latin America",
    field: "science",
    status: "REPORTED",
    headline: "Innospace SEBIT test flight targeted today",
    body: "South Korean startup Innospace targets today for a suborbital test flight of its SEBIT rocket from Alcântara, Brazil, a retry after its August flight was terminated.",
    why: "A successful suborbital test would put Brazil's Alcântara on the map as a commercial launch site after August's terminated flight.",
    source: "DongA Science",
    time: "17:30 UTC",
    lat: -2.4,
    lon: -44.4,
    place: "Alcântara, Brazil",
  },
];

export const BRIEFS: Brief[] = [
  { id: 14, headline: "NZ PM holds coalition talks to stay in power", source: "Reuters" },
  { id: 15, headline: "INDIA bloc leaders fly out before Parliament session", source: "India Today" },
  { id: 16, headline: "Ukraine says it struck Russian Rubicon drone-unit base", source: "jetcopter" },
  { id: 17, headline: "Ukraine orders €450m in Swedish air-defence radars", source: "The Independent" },
  { id: 18, headline: "Buffalo airport bomb threat deemed unfounded", source: "Archynetys, NFTA" },
  { id: 19, headline: "Beach Boys co-founder Mike Love dies aged 85", source: "Reuters, CNN" },
  { id: 20, headline: "Somali American Uber driver dies after assault", source: "Reuters" },
  { id: 21, headline: "Ohio State routs Michigan 45–0", source: "Archynetys" },
  { id: 22, headline: "LSU beats Arkansas 25–10, keeps Golden Boot", source: "Archynetys" },
  { id: 23, headline: "Clemson beats South Carolina 21–17 on walk-off TD", source: "Archynetys" },
  { id: 24, headline: "BYU routs Cincinnati 42–10", source: "AP" },
  { id: 25, headline: "WWE Survivor Series: Bloodline wins WarGames", source: "Bleacher Report, Fightful" },
  { id: 26, headline: "Gauthier ties NHL record with 20th goal in November", source: "Reuters" },
  { id: 27, headline: "Qatar Grand Prix race today at Lusail", source: "RNT Motorsports, Sportradar" },
  { id: 28, headline: "SpaceX scrubs USSF-380 launch, retargets", source: "Spaceflight Now" },
  { id: 29, headline: "Brazil police arrest ex-Banco Master CEO", source: "Reuters" },
  { id: 30, headline: "Brazil Congress lets betting-ban deadline lapse", source: "affpapa" },
  { id: 31, headline: "Philippines: 100,000+ farmers get P915M El Niño aid", source: "GMA News" },
  { id: 32, headline: "Taiwan seeks dialogue without preconditions", source: "Reuters" },
  { id: 33, headline: "Greek president continues Istanbul visit", source: "Greek presidency" },
  { id: 34, headline: "Duterte supporters renew rejection of ICC jurisdiction", source: "GMA Network" },
  { id: 35, headline: "Lagos senator Idiat Adebule buried", source: "NaijaChoice, Matrix" },
];

export const TIMELINE: { t: string; label: string }[] = [
  { t: "00:05", label: "Clemson walk-off TD, 21–17" },
  { t: "01:30", label: "M5.4 quake strikes the Maluku Sea" },
  { t: "01:43", label: "SpaceX scrubs USSF-380 launch" },
  { t: "05:18", label: "Philippines challenges Chinese vessel" },
  { t: "08:00", label: "Spain election polls open" },
  { t: "13:00", label: "OPEC+ meeting begins" },
  { t: "14:00", label: "Davis Cup final begins" },
];

export const NUMBERS: { v: string; label: string }[] = [
  { v: "38,728,356", label: "registered voters in Spain" },
  { v: "176", label: "seats for a Congress majority" },
  { v: "143 mm", label: "record rain in Piura, Peru" },
  { v: "3,000,000+", label: "TSA screenings expected" },
  { v: "105", label: "drones downed near Moscow" },
  { v: "7,021", label: "American Airlines flights" },
];

export const REGIONS: { name: string; n: number; color: string }[] = [
  { name: "EUROPE", n: 6, color: "#1d4ed8" },
  { name: "N. AMERICA", n: 10, color: "#0e7490" },
  { name: "LATIN AMERICA", n: 4, color: "#15803d" },
  { name: "MIDDLE EAST", n: 2, color: "#b45309" },
  { name: "AFRICA", n: 1, color: "#a16207" },
  { name: "SOUTH ASIA", n: 1, color: "#be185d" },
  { name: "EAST ASIA", n: 2, color: "#b91c1c" },
  { name: "SE ASIA / OCEANIA", n: 7, color: "#0f766e" },
  { name: "SPACE / TECH", n: 2, color: "#6d28d9" },
];

export const LEFT_OUT: string[] = [
  "M5.0 quake, S. California (28 Nov)",
  "Myanmar airstrikes (28 Nov)",
  "Black Friday $13.1bn (28 Nov)",
  "Macy's Parade (28 Nov)",
];

export const NOT_YET: string[] = [
  "Spain results (after 20:00 UTC)",
  "OPEC+ decision",
  "Davis Cup · Qatar GP · Cygnus · SEBIT",
  "USSF-380 window",
  "Duterte trial + India session Mon 30 Nov",
  "Ecuador results · St Andrew liturgy Mon 30 Nov",
];

export const STATUS_COLORS: Record<Status, string> = {
  OFFICIAL: "#1b7a3d",
  CONFIRMED: "#1d4ed8",
  REPORTED: "#b45309",
  CLAIM: "#b91c1c",
};

export const REGION_COLORS: Record<string, string> = {
  Europe: "#1d4ed8",
  "North America": "#0e7490",
  "Latin America": "#15803d",
  "Middle East": "#b45309",
  Africa: "#a16207",
  "South Asia": "#be185d",
  "East Asia": "#b91c1c",
  "SE Asia/Oceania": "#0f766e",
  "Space/Tech": "#6d28d9",
};
