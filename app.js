// F1 history site.
const { useState, useMemo, useEffect, useRef } = React;

// Shortcut so I'm not typing React.createElement everywhere
const h = React.createElement;

/* Data */

// [year, driver, team]
const champions = [
  [1950, "Giuseppe Farina", "Alfa Romeo"],
  [1951, "Juan Manuel Fangio", "Alfa Romeo"],
  [1952, "Alberto Ascari", "Ferrari"],
  [1953, "Alberto Ascari", "Ferrari"],
  [1954, "Juan Manuel Fangio", "Maserati / Mercedes"],
  [1955, "Juan Manuel Fangio", "Mercedes"],
  [1956, "Juan Manuel Fangio", "Ferrari"],
  [1957, "Juan Manuel Fangio", "Maserati"],
  [1958, "Mike Hawthorn", "Ferrari"],
  [1959, "Jack Brabham", "Cooper"],
  [1960, "Jack Brabham", "Cooper"],
  [1961, "Phil Hill", "Ferrari"],
  [1962, "Graham Hill", "BRM"],
  [1963, "Jim Clark", "Lotus"],
  [1964, "John Surtees", "Ferrari"],
  [1965, "Jim Clark", "Lotus"],
  [1966, "Jack Brabham", "Brabham"],
  [1967, "Denny Hulme", "Brabham"],
  [1968, "Graham Hill", "Lotus"],
  [1969, "Jackie Stewart", "Matra"],
  [1970, "Jochen Rindt", "Lotus"],
  [1971, "Jackie Stewart", "Tyrrell"],
  [1972, "Emerson Fittipaldi", "Lotus"],
  [1973, "Jackie Stewart", "Tyrrell"],
  [1974, "Emerson Fittipaldi", "McLaren"],
  [1975, "Niki Lauda", "Ferrari"],
  [1976, "James Hunt", "McLaren"],
  [1977, "Niki Lauda", "Ferrari"],
  [1978, "Mario Andretti", "Lotus"],
  [1979, "Jody Scheckter", "Ferrari"],
  [1980, "Alan Jones", "Williams"],
  [1981, "Nelson Piquet", "Brabham"],
  [1982, "Keke Rosberg", "Williams"],
  [1983, "Nelson Piquet", "Brabham"],
  [1984, "Niki Lauda", "McLaren"],
  [1985, "Alain Prost", "McLaren"],
  [1986, "Alain Prost", "McLaren"],
  [1987, "Nelson Piquet", "Williams"],
  [1988, "Ayrton Senna", "McLaren"],
  [1989, "Alain Prost", "McLaren"],
  [1990, "Ayrton Senna", "McLaren"],
  [1991, "Ayrton Senna", "McLaren"],
  [1992, "Nigel Mansell", "Williams"],
  [1993, "Alain Prost", "Williams"],
  [1994, "Michael Schumacher", "Benetton"],
  [1995, "Michael Schumacher", "Benetton"],
  [1996, "Damon Hill", "Williams"],
  [1997, "Jacques Villeneuve", "Williams"],
  [1998, "Mika Häkkinen", "McLaren"],
  [1999, "Mika Häkkinen", "McLaren"],
  [2000, "Michael Schumacher", "Ferrari"],
  [2001, "Michael Schumacher", "Ferrari"],
  [2002, "Michael Schumacher", "Ferrari"],
  [2003, "Michael Schumacher", "Ferrari"],
  [2004, "Michael Schumacher", "Ferrari"],
  [2005, "Fernando Alonso", "Renault"],
  [2006, "Fernando Alonso", "Renault"],
  [2007, "Kimi Räikkönen", "Ferrari"],
  [2008, "Lewis Hamilton", "McLaren"],
  [2009, "Jenson Button", "Brawn"],
  [2010, "Sebastian Vettel", "Red Bull"],
  [2011, "Sebastian Vettel", "Red Bull"],
  [2012, "Sebastian Vettel", "Red Bull"],
  [2013, "Sebastian Vettel", "Red Bull"],
  [2014, "Lewis Hamilton", "Mercedes"],
  [2015, "Lewis Hamilton", "Mercedes"],
  [2016, "Nico Rosberg", "Mercedes"],
  [2017, "Lewis Hamilton", "Mercedes"],
  [2018, "Lewis Hamilton", "Mercedes"],
  [2019, "Lewis Hamilton", "Mercedes"],
  [2020, "Lewis Hamilton", "Mercedes"],
  [2021, "Max Verstappen", "Red Bull"],
  [2022, "Max Verstappen", "Red Bull"],
  [2023, "Max Verstappen", "Red Bull"],
  [2024, "Max Verstappen", "Red Bull"],
  [2025, "Lando Norris", "McLaren"],
  [2026, "Kimi Antonelli", "Mercedes"],
];

const eras = [
  {
    id: "50s",
    label: "1950s",
    years: "1950 - 1959",
    title: "The very first seasons",
    text: "The first championship race was the 1950 British Grand Prix at Silverstone. The cars were loud and front-engined, and the drivers wore cloth caps and almost no safety gear. Fangio was the star of the decade, and right at the end Cooper showed that an engine behind the driver was the future.",
    facts: [
      "First race: 1950 British GP at Silverstone",
      "Fangio won 5 titles with 4 different teams",
      "Cooper's rear-engined car won the 1959 title",
    ],
    champs: "Farina, Fangio, Ascari, Hawthorn, Brabham",
  },
  {
    id: "60s",
    label: "1960s",
    years: "1960 - 1969",
    title: "Engines move to the back",
    text: "Small British teams took over from the big Italian names. Lotus and Jim Clark were the combination to beat, and the Cosworth DFV engine arrived in 1967 and powered the grid for years afterwards.",
    facts: [
      "Cosworth DFV debuted in 1967",
      "Jim Clark won 25 grands prix before he died in 1968",
      "Graham Hill won the title in 1962 and 1968",
    ],
    champs: "Brabham, P. Hill, G. Hill, Clark, Surtees, Hulme, Stewart",
  },
  {
    id: "70s",
    label: "1970s",
    years: "1970 - 1979",
    title: "Wings, sponsors and danger",
    text: "Wings, bright sponsor colours and ground effect changed how the cars looked and drove. The sport was still deadly, and Jackie Stewart pushed hard for safer tracks. The decade ended with Lotus ground-effect cars and the Hunt vs Lauda fight.",
    facts: [
      "Jochen Rindt is still the only posthumous champion (1970)",
      "1976: Hunt beat Lauda by one point",
      "Lauda was back in a car six weeks after his Nürburgring fire",
    ],
    champs: "Rindt, Stewart, Fittipaldi, Lauda, Hunt, Andretti, Scheckter",
  },
  {
    id: "80s",
    label: "1980s",
    years: "1980 - 1989",
    title: "Turbo monsters and Senna vs Prost",
    text: "Turbo engines made well over 1000 horsepower in qualifying trim. Then the rivalry of Ayrton Senna and Alain Prost took over as McLaren teammates, and it ended in a crash at Suzuka in 1989 that helped decide the title.",
    facts: [
      "Turbos were banned after the 1988 season",
      "1984: Lauda beat Prost by just half a point",
      "Senna won his first title in 1988",
    ],
    champs: "Jones, Piquet, K. Rosberg, Lauda, Prost, Senna",
  },
  {
    id: "90s",
    label: "1990s",
    years: "1990 - 1999",
    title: "Electronics and a heavy 1994",
    text: "Active suspension and traction control made Williams almost untouchable in the early nineties. Michael Schumacher arrived in 1991. The 1994 San Marino weekend took the lives of Roland Ratzenberger and Ayrton Senna, and it kicked off a huge push for safety that is still going.",
    facts: [
      "Schumacher debuted at Spa in 1991",
      "Williams won five constructors' titles in the decade",
      "Häkkinen and McLaren closed the decade with two titles",
    ],
    champs: "Senna, Mansell, Prost, Schumacher, D. Hill, Villeneuve, Häkkinen",
  },
  {
    id: "00s",
    label: "2000s",
    years: "2000 - 2009",
    title: "The red years and new faces",
    text: "Schumacher and Ferrari won five straight titles from 2000 to 2004. Fernando Alonso broke that run with Renault in 2005. The decade closed with Hamilton winning his first title on the last corner of the last lap in 2008, and then little Brawn GP winning everything in 2009.",
    facts: [
      "Schumacher: 5 titles in a row for Ferrari",
      "2008: Hamilton won the title by one point",
      "Brawn GP won the 2009 title in its only season",
    ],
    champs: "Schumacher, Alonso, Räikkönen, Hamilton, Button",
  },
  {
    id: "10s",
    label: "2010s",
    years: "2010 - 2019",
    title: "Vettel, then the Silver Arrows",
    text: "Sebastian Vettel and Red Bull won four titles in a row. In 2014 the sport moved to hybrid V6 turbo engines, and Mercedes got it so right that they won every constructors' title from 2014 to 2021. The halo became standard in 2018.",
    facts: [
      "Vettel was the youngest champion ever when he won in 2010",
      "Hybrid V6 turbo power units started in 2014",
      "Rosberg retired a few days after winning the 2016 title",
    ],
    champs: "Vettel, Hamilton, Rosberg",
  },
  {
    id: "20s",
    label: "2020s",
    years: "2020 - today",
    title: "New rules, new names",
    text: "Verstappen beat Hamilton on the final lap of 2021 and then ruled the next few years. McLaren came back to the top in 2025, when Lando Norris won by two points. In 2026 a brand new rule set arrived, and 20 year old Kimi Antonelli became the youngest champion ever.",
    facts: [
      "2023: Verstappen won 19 of 22 races",
      "2025: Norris beat Verstappen by 2 points",
      "2026: new power units and active aero, Mercedes won both titles",
    ],
    champs: "Hamilton, Verstappen, Norris, Antonelli",
  },
];

const legends = [
  { name: "Juan Manuel Fangio", meta: "Argentina | 1950s", titles: 5, wins: "24", text: "Won 24 of his 51 races. Everyone after him got measured against that record." },
  { name: "Jim Clark", meta: "Scotland | 1960s", titles: 2, wins: "25", text: "Smooth, quick and nearly unbeatable in a Lotus. He died racing in 1968." },
  { name: "Jackie Stewart", meta: "Scotland | 1970s", titles: 3, wins: "27", text: "Won on track, then spent years fighting for safer circuits and cars." },
  { name: "Ayrton Senna", meta: "Brazil | 1980s - 90s", titles: 3, wins: "41", text: "A wizard in the rain and in qualifying. He was lost at Imola in 1994." },
  { name: "Alain Prost", meta: "France | 1980s - 90s", titles: 4, wins: "51", text: "Called The Professor. Calm, calculating and brutal over a full season." },
  { name: "Michael Schumacher", meta: "Germany | 1990s - 2000s", titles: 7, wins: "91", text: "Seven titles, five of them in a row with Ferrari. He changed how fit drivers had to be." },
  { name: "Lewis Hamilton", meta: "Great Britain | 2000s - now", titles: 7, wins: "100+", text: "Equalled Schumacher's seven titles and holds the record for race wins." },
  { name: "Max Verstappen", meta: "Netherlands | 2010s - now", titles: 4, wins: "70+", text: "Four titles in a row from 2021, including a record 19 wins in 2023." },
];

const records = [
  { big: "7", text: "World titles, shared by Michael Schumacher and Lewis Hamilton." },
  { big: "19", text: "Wins in one season, by Max Verstappen in 2023." },
  { big: "16", text: "Constructors' titles for Ferrari, the only team in every season since 1950." },
  { big: "20y 68d", text: "Age of Kimi Antonelli when he became the youngest champion in 2026." },
  { big: "0.01s", text: "Closest finish ever, Gethin over Peterson at Monza in 1971." },
  { big: "0.5", text: "Points between Lauda and Prost in the 1984 championship." },
];

const tracks = [
  {
    id: "monaco",
    name: "Monaco",
    place: "Monte Carlo, Monaco",
    since: 1950,
    km: 3.337,
    note: "A street circuit around the harbour. Overtaking is so hard that qualifying often decides the race.",
    start: [64.9, 102.5, -50.1],
    path: "M64.9 102.5C68.9 97.7 72.8 93.7 76.7 89.8C80.5 85.8 84.4 82.0 88.0 78.9C91.6 75.9 94.7 73.8 98.1 71.4C101.5 69.1 105.1 66.7 108.4 64.9C111.6 63.1 114.2 60.6 117.6 60.6C121.1 60.7 125.1 62.8 129.2 65.2C134.5 68.3 142.2 74.3 149.6 79.3C156.9 84.3 165.6 90.2 173.2 95.0C180.7 99.7 187.2 103.5 194.8 107.8C202.3 112.1 211.1 116.5 218.6 120.7C226.2 124.9 234.1 129.9 240.1 132.9C245.3 135.5 250.3 137.7 254.3 138.6C257.9 139.5 261.5 138.9 264.1 138.5C266.5 138.1 268.5 137.1 270.1 136.2C271.6 135.3 272.3 134.4 273.4 133.0C274.5 131.6 275.7 130.0 276.6 127.9C277.5 125.5 278.5 121.9 279.1 118.6C279.7 115.3 279.7 111.0 280.2 108.2C280.6 105.7 280.9 103.5 281.9 101.8C282.9 100.2 284.3 99.0 286.3 98.4C290.3 97.2 298.2 95.4 305.7 94.6C314.2 93.7 329.8 92.4 337.5 92.9C343.3 93.3 350.2 95.0 352.0 97.6C353.8 100.2 349.4 104.8 348.4 108.6C347.3 112.4 345.9 118.3 345.8 120.5C345.7 121.5 347.2 122.8 347.8 122.0C348.7 120.8 349.5 115.2 351.3 113.0C353.2 110.8 355.6 108.7 358.7 108.6C361.9 108.5 367.2 111.0 370.1 112.5C372.8 113.9 375.9 115.6 376.3 117.6C376.7 119.6 374.5 122.1 372.5 124.3C369.8 127.3 364.6 131.7 359.9 135.5C355.2 139.3 348.9 143.8 344.1 147.0C339.4 150.2 335.2 152.7 331.3 154.8C327.3 156.8 324.6 158.1 320.3 159.4C315.9 160.6 310.8 161.8 304.8 162.4C298.7 163.0 290.8 163.5 283.6 162.9C276.3 162.2 268.3 160.5 261.1 158.5C253.9 156.5 247.0 153.8 240.3 150.8C233.6 147.8 227.1 144.0 220.6 140.4C214.2 136.9 206.7 132.2 201.5 129.7C197.2 127.5 192.3 126.4 189.5 125.3C187.7 124.5 186.5 124.2 185.0 123.0C181.6 120.3 175.6 114.1 169.5 109.0C162.2 103.0 149.4 91.9 141.5 86.7C134.7 82.2 127.2 78.4 122.0 77.7C117.1 77.0 113.7 80.5 109.9 82.4C106.0 84.3 101.7 87.1 98.6 89.4C95.5 91.6 93.0 93.8 91.2 96.2C89.3 98.6 88.8 100.7 87.5 103.5C85.8 107.3 84.1 113.2 80.9 118.6C77.6 124.2 71.4 132.7 67.5 137.2C64.1 141.0 59.7 143.0 57.0 145.5C54.5 147.8 52.7 149.1 51.0 152.1C49.1 155.6 46.7 161.6 45.4 166.7C44.1 171.8 43.6 178.0 43.3 182.6C43.1 187.0 44.7 191.5 44.0 194.1C43.4 196.4 41.7 198.1 39.4 198.1C36.9 198.1 32.2 195.8 29.5 194.2C26.8 192.6 24.3 190.3 23.3 188.5C22.4 186.9 22.9 185.4 23.3 183.6C23.9 181.2 25.5 177.7 26.7 174.0C27.9 170.0 29.0 164.9 31.0 159.7C32.9 154.6 35.1 149.1 38.4 142.9C41.9 136.1 48.0 125.6 52.4 118.9C56.7 112.3 60.8 107.4 64.9 102.5Z",
  },
  {
    id: "monza",
    name: "Monza",
    place: "Monza, Italy",
    since: 1950,
    km: 5.793,
    note: "Called the Temple of Speed. Long straights and big braking zones, and it has hosted the Italian GP almost every year since 1950.",
    start: [297.6, 218.9, -179.3],
    path: "M297.6 218.9C285.3 218.8 260.5 218.5 241.1 218.1C221.6 217.6 196.1 216.8 180.9 216.2C169.1 215.8 157.1 214.7 149.9 214.8C145.2 214.8 142.0 215.8 137.7 216.4C133.5 217.0 129.2 217.9 124.4 218.2C119.6 218.5 113.5 218.4 108.8 218.1C104.0 217.9 99.2 217.4 95.9 216.8C93.1 216.3 90.9 215.5 88.7 214.6C86.6 213.8 85.1 212.9 83.0 211.6C81.0 210.2 78.8 208.6 76.6 206.6C74.4 204.5 71.9 202.0 69.8 199.3C67.8 196.6 65.7 193.4 64.1 190.4C62.5 187.5 61.3 185.1 60.1 181.5C58.9 177.8 57.9 173.3 56.9 168.1C55.6 161.7 54.0 151.2 52.4 142.8C50.7 134.5 48.7 124.2 46.9 118.1C45.6 113.4 43.9 110.7 41.9 106.3C39.9 102.0 37.3 97.5 34.9 91.9C32.3 85.9 28.3 76.1 26.3 70.4C24.6 65.6 23.1 60.4 22.9 57.5C22.7 55.6 23.8 54.2 24.7 52.9C25.5 51.6 26.3 50.4 27.8 49.7C30.4 48.7 35.2 47.4 39.7 46.5C45.2 45.4 53.7 42.2 60.4 43.2C67.0 44.3 73.5 47.6 79.5 53.1C85.6 58.7 91.4 69.7 97.1 77.1C102.7 84.5 106.6 90.3 113.3 97.7C120.2 105.3 129.1 113.6 138.6 122.7C148.0 131.9 161.8 145.5 170.0 152.6C176.2 158.0 183.1 163.2 187.5 165.4C190.5 167.0 193.5 165.5 196.4 166.0C199.2 166.5 202.1 167.3 204.6 168.4C207.0 169.4 208.1 172.0 210.9 172.4C218.7 173.5 236.1 174.6 251.5 175.2C270.9 175.9 307.7 176.4 326.9 176.8C342.1 177.2 359.5 177.5 366.8 177.9C368.4 178.0 369.5 178.4 370.8 179.2C372.1 179.9 373.3 180.9 374.4 182.3C375.4 183.7 376.3 185.6 376.8 187.4C377.3 189.3 377.5 191.4 377.2 193.3C377.0 195.2 376.4 197.1 375.4 198.9C374.5 200.8 373.3 202.7 371.5 204.5C369.8 206.2 367.5 208.0 365.0 209.5C362.5 211.0 360.0 212.4 356.7 213.4C352.8 214.5 347.6 215.4 342.0 216.1C335.1 217.1 322.4 218.6 315.0 219.0C308.4 219.4 304.2 219.0 297.6 218.9Z",
  },
  {
    id: "silverstone",
    name: "Silverstone",
    place: "Silverstone, Great Britain",
    since: 1950,
    km: 5.891,
    note: "Host of the very first world championship race in 1950, built on an old airfield.",
    start: [121.2, 31.7, 34.9],
    path: "M121.2 31.7C132.3 39.4 164.3 62.4 177.1 72.1C185.5 78.5 194.5 84.9 198.3 90.0C201.2 94.0 199.6 97.9 199.7 102.8C200.0 108.1 199.4 116.4 199.5 121.9C199.7 127.0 199.3 131.2 200.8 135.4C202.4 139.7 205.6 143.0 208.9 147.4C212.4 152.2 219.0 159.7 222.3 164.5C225.2 168.6 228.7 173.3 228.9 176.1C229.1 178.9 225.9 179.8 223.5 181.4C220.8 183.1 215.7 184.8 213.0 186.5C210.6 188.1 207.5 189.9 207.3 191.6C207.2 193.3 209.9 195.5 212.3 196.7C215.4 198.3 221.5 200.2 226.0 201.0C230.5 201.9 235.1 204.5 239.3 201.8C246.1 197.4 256.9 185.6 266.8 174.7C278.7 161.5 299.9 135.9 311.0 122.5C319.7 112.0 329.5 99.7 333.3 94.3C334.2 93.0 333.8 91.5 333.8 90.1C333.7 88.6 333.5 87.0 332.9 85.5C332.3 84.1 331.8 82.5 330.2 81.4C328.4 80.2 325.2 79.1 321.9 78.1C318.5 76.9 312.8 75.8 309.6 74.5C306.8 73.4 304.0 71.9 302.7 70.4C301.6 69.1 301.8 67.5 302.1 65.9C302.3 64.3 303.1 62.3 304.4 60.8C305.6 59.3 307.0 57.1 309.4 56.9C312.3 56.6 317.2 57.4 321.6 59.1C327.0 61.1 335.8 65.6 341.7 69.1C347.6 72.6 353.3 76.8 356.9 80.0C359.8 82.5 361.9 84.4 363.1 88.0C365.1 93.9 367.1 104.8 368.8 115.3C370.8 127.5 373.8 149.5 375.3 161.5C376.4 171.2 377.3 182.0 377.5 187.2C377.5 189.3 376.8 190.9 376.1 192.4C375.5 194.0 374.6 195.3 373.5 196.6C372.4 197.9 371.2 199.3 369.3 200.3C366.8 201.7 362.5 203.5 358.2 205.0C352.8 206.8 345.2 209.2 337.0 211.0C328.9 212.8 318.8 214.1 309.1 215.8C299.3 217.4 287.2 219.0 278.4 220.7C270.1 222.4 262.5 225.2 256.7 226.3C251.9 227.1 248.0 227.3 243.8 226.9C239.5 226.4 234.9 224.4 231.4 223.7C228.0 223.0 225.1 222.2 222.3 222.4C219.6 222.7 217.6 223.9 214.9 225.3C212.2 226.6 208.7 229.2 206.2 230.6C203.8 231.9 201.6 233.2 199.7 233.8C198.1 234.3 196.7 234.3 195.2 234.2C193.6 234.0 192.0 233.9 190.5 232.8C188.6 231.6 186.3 229.1 184.1 226.5C181.7 223.8 180.1 219.2 176.2 216.3C169.5 211.2 156.3 203.3 143.6 196.3C127.7 187.6 98.4 173.1 80.8 163.9C64.6 155.3 47.5 146.2 38.5 140.8C33.6 137.8 29.4 134.2 26.9 131.3C24.7 128.8 23.6 125.9 23.1 123.3C22.6 120.6 22.4 118.0 23.8 115.3C25.2 112.5 28.2 109.4 31.6 106.4C36.6 101.9 46.0 95.7 53.7 88.7C61.3 81.6 72.3 70.8 77.3 64.2C81.2 59.1 82.9 52.3 83.8 48.8C84.3 46.6 82.2 44.8 82.6 43.0C82.9 41.2 84.2 39.6 85.7 38.0C87.4 36.3 89.9 34.2 92.5 32.5C95.1 30.9 98.4 29.3 101.4 28.2C104.4 27.0 107.2 25.1 110.5 25.7C113.8 26.3 117.4 29.0 121.2 31.7Z",
  },
  {
    id: "spa",
    name: "Spa-Francorchamps",
    place: "Stavelot, Belgium",
    since: 1950,
    km: 7.004,
    note: "The longest track on the calendar, with Eau Rouge and Raidillon and weather that changes lap to lap.",
    start: [89.1, 196.3, 146.2],
    path: "M89.1 196.3C78.7 203.2 58.9 216.2 51.0 219.3C47.3 220.7 42.3 217.8 41.7 214.6C41.0 211.4 44.2 205.4 47.0 200.3C50.2 194.5 55.4 187.4 60.8 179.7C66.6 171.5 76.2 159.2 81.7 151.5C86.5 144.9 91.2 137.7 93.9 133.7C95.5 131.4 96.2 129.4 98.1 127.5C100.1 125.7 102.8 124.6 105.6 122.7C109.9 119.9 117.0 115.4 123.7 110.5C130.6 105.3 141.1 96.6 147.6 91.5C153.2 87.0 156.3 83.5 162.5 79.8C169.8 75.4 180.5 70.6 191.6 65.1C205.4 58.3 230.8 46.0 245.3 39.2C257.9 33.2 272.0 26.6 278.9 24.1C281.6 23.1 284.4 23.6 286.5 24.1C288.6 24.7 289.3 26.8 291.5 27.3C293.7 27.9 296.6 28.0 299.7 27.5C303.1 27.0 306.9 23.7 311.5 24.5C316.4 25.3 323.2 28.2 329.1 32.7C335.6 37.6 345.5 48.2 350.5 54.2C354.7 59.2 358.4 65.7 359.3 68.8C359.8 70.8 357.2 72.1 355.8 72.9C354.4 73.7 352.7 74.1 351.0 73.4C349.0 72.6 346.5 70.4 344.0 68.2C341.3 65.8 337.5 61.5 334.8 59.1C332.4 57.0 330.8 54.5 327.9 54.3C324.9 54.1 321.1 56.1 317.1 57.7C310.9 60.3 300.1 65.3 290.6 69.5C281.0 73.8 267.4 79.5 259.9 83.2C254.2 86.1 248.3 89.2 245.6 92.0C243.4 94.3 243.8 97.2 243.5 100.2C243.3 103.2 243.5 106.9 243.9 109.7C244.3 112.6 245.0 115.0 246.1 117.2C247.1 119.5 248.6 121.5 250.3 123.4C252.0 125.3 253.6 127.2 256.3 128.4C260.6 130.2 268.3 132.2 275.8 134.3C284.1 136.7 298.7 139.9 306.5 142.4C312.8 144.4 319.8 146.8 322.6 149.3C324.9 151.2 323.6 154.1 323.7 157.1C323.8 160.2 323.0 164.5 323.4 167.7C323.8 171.0 323.7 173.8 326.0 176.4C328.3 179.0 332.9 181.1 337.4 183.6C342.1 186.2 350.1 189.4 354.4 191.9C358.0 194.1 362.0 196.1 363.2 198.7C364.4 201.3 362.7 204.3 361.4 207.4C360.1 210.9 357.3 216.5 354.9 219.9C352.6 223.4 350.3 226.4 347.5 228.1C344.7 229.7 341.8 229.9 338.2 229.8C334.4 229.8 329.8 229.2 324.9 227.7C320.0 226.2 314.1 223.5 308.9 220.8C303.7 218.0 298.6 215.0 293.7 211.1C288.9 207.3 284.9 203.0 280.0 197.7C275.1 192.4 269.2 184.6 264.4 179.3C259.7 174.1 254.9 169.2 251.3 166.1C248.4 163.6 246.2 162.4 242.7 160.9C239.2 159.3 235.1 158.2 230.3 156.9C225.4 155.6 217.9 154.0 213.1 153.2C208.8 152.5 205.5 151.4 201.5 152.2C197.5 153.0 193.8 155.6 189.2 158.0C183.8 160.9 175.0 166.2 168.9 169.5C162.7 172.7 157.5 175.5 152.4 177.5C147.3 179.5 143.2 180.6 138.2 181.4C133.1 182.2 126.3 183.1 122.2 182.4C118.4 181.8 116.9 176.0 113.4 177.5C107.8 179.8 98.8 189.8 89.1 196.3Z",
  },
  {
    id: "suzuka",
    name: "Suzuka",
    place: "Suzuka, Japan",
    since: 1987,
    km: 5.807,
    note: "The only figure-eight layout on the calendar, where the track crosses over itself on a bridge.",
    start: [299.2, 103.7, 50.6],
    path: "M299.2 103.7C311.1 118.2 344.4 159.0 357.3 176.3C365.6 187.4 373.7 200.5 376.5 207.4C377.9 211.2 375.0 215.0 373.8 217.6C372.6 220.2 370.7 222.4 369.0 223.4C367.2 224.5 365.2 225.0 363.3 223.9C360.8 222.6 357.2 218.8 353.9 215.2C350.2 211.1 344.7 203.3 340.7 199.2C337.1 195.5 333.1 192.2 330.1 190.6C327.7 189.3 325.1 190.0 322.9 189.4C320.8 188.8 318.9 188.4 317.2 186.8C315.5 185.2 314.1 182.7 312.7 179.9C311.3 177.1 310.2 173.0 308.9 170.1C307.5 167.2 306.6 164.5 304.5 162.7C302.4 160.8 299.6 159.9 296.3 158.9C293.0 157.8 288.1 157.3 284.8 156.2C281.6 155.2 278.7 154.0 276.8 152.4C274.9 150.8 274.0 149.0 273.4 146.7C272.9 144.4 273.1 141.5 273.5 138.4C274.0 135.3 275.5 131.2 276.1 128.1C276.7 124.9 277.3 122.0 276.9 119.5C276.5 117.0 275.2 114.9 273.5 113.0C271.8 111.0 269.2 109.1 266.7 107.6C264.1 106.1 261.2 104.9 258.3 104.0C255.5 103.1 252.8 102.3 249.5 102.3C246.3 102.2 242.5 102.7 239.0 103.6C235.5 104.5 232.2 105.4 228.6 107.7C225.0 110.0 221.9 114.2 217.4 117.7C212.3 121.7 204.7 129.0 197.8 131.7C190.9 134.4 181.6 136.5 176.1 134.0C170.6 131.5 167.2 123.5 164.7 116.7C162.1 109.9 161.3 99.8 160.7 93.1C160.1 86.8 160.7 81.1 161.2 76.4C161.6 72.2 163.8 67.2 163.4 65.5C162.9 63.7 159.8 64.7 158.3 65.9C155.5 68.2 150.4 75.2 146.7 79.2C143.1 83.2 139.4 87.6 136.4 90.0C133.8 92.1 131.2 93.0 128.5 93.9C125.8 94.7 123.2 95.1 119.9 95.2C116.7 95.3 112.9 95.2 109.0 94.6C105.2 94.0 100.8 93.1 96.7 91.7C92.6 90.3 88.1 88.3 84.4 86.2C80.7 84.1 77.1 81.6 74.4 79.3C71.6 77.1 70.0 75.6 68.0 72.7C65.9 69.7 64.1 65.8 62.0 61.5C59.8 57.1 57.2 50.5 55.0 46.5C53.1 43.0 51.3 39.5 49.1 37.7C46.9 35.9 44.7 36.0 41.9 35.8C39.2 35.7 35.3 36.2 32.6 37.1C29.9 37.9 27.2 39.3 25.6 40.8C24.0 42.4 23.2 44.4 22.9 46.3C22.6 48.2 22.6 50.1 23.6 52.2C24.6 54.4 26.6 57.0 29.1 59.4C32.2 62.4 36.9 66.6 42.2 70.5C47.7 74.5 54.1 79.4 62.1 83.4C71.9 88.4 86.0 94.4 101.1 100.1C116.3 105.8 139.6 114.0 153.5 117.8C165.2 120.9 176.7 123.7 184.9 122.7C192.6 121.8 196.1 116.6 202.4 112.2C208.8 107.8 216.9 100.4 222.7 96.3C228.0 92.6 233.2 89.4 237.2 87.8C240.6 86.4 243.9 87.2 246.7 86.7C249.5 86.1 251.8 85.1 254.0 84.3C256.3 83.5 258.1 82.4 260.3 81.9C262.4 81.5 264.7 81.5 266.9 81.7C269.1 81.9 271.4 82.3 273.6 83.1C275.8 83.8 278.1 84.9 280.2 86.0C282.3 87.0 284.1 87.6 286.0 89.4C289.2 92.3 294.5 98.0 299.2 103.7Z",
  },
  {
    id: "interlagos",
    name: "São Paulo",
    place: "Interlagos, São Paulo, Brazil",
    since: 1973,
    km: 4.309,
    note: "Runs anti-clockwise and up and down a hill. It has seen some of the sport's craziest title finishes, including 2008.",
    start: [125.5, 43.0, 165.6],
    path: "M125.5 43.0C101.4 49.2 76.4 56.1 61.1 60.8C50.5 64.0 39.1 68.4 33.9 71.1C31.5 72.4 29.9 74.6 29.8 77.1C29.7 79.5 31.5 82.7 33.3 85.8C35.2 89.1 39.2 93.8 41.1 97.0C42.9 100.0 44.7 102.8 45.1 105.1C45.4 107.5 44.1 108.9 43.2 111.2C42.2 113.6 40.3 116.8 38.9 120.1C37.6 123.5 35.9 127.6 35.0 131.3C34.2 135.0 33.9 138.8 34.0 142.2C34.0 145.7 34.4 149.0 35.3 152.2C36.1 155.4 37.3 158.3 38.9 161.3C40.5 164.2 42.6 167.4 44.7 170.0C46.9 172.6 48.7 174.9 51.8 176.9C55.6 179.3 61.1 182.2 67.2 184.2C80.1 188.5 105.5 195.9 129.2 202.3C155.2 209.4 199.7 221.0 223.2 226.7C240.8 231.0 261.2 235.7 270.0 236.8C272.5 237.1 274.3 235.5 275.8 233.4C277.6 230.7 279.4 225.8 280.7 220.8C282.2 215.3 283.7 206.2 284.4 200.5C285.0 195.2 285.2 189.9 284.9 186.3C284.6 183.5 283.6 181.4 282.5 179.1C281.5 176.7 280.3 174.5 278.7 172.3C277.0 170.0 275.3 167.7 272.6 165.4C267.1 160.9 256.0 152.5 245.7 144.8C233.9 135.9 212.8 120.7 201.7 112.2C192.9 105.6 183.3 98.1 179.0 94.1C177.2 92.4 176.9 90.5 176.3 88.3C175.6 86.0 175.3 83.5 175.3 80.6C175.3 77.8 175.6 74.3 176.3 71.2C177.1 68.0 178.1 64.7 179.6 61.9C181.0 59.1 183.0 56.4 185.0 54.4C186.9 52.4 188.4 50.9 191.1 49.7C194.0 48.4 198.0 47.6 202.3 46.6C207.2 45.6 215.1 44.2 220.3 43.4C225.4 42.7 230.6 42.2 233.8 42.3C236.0 42.3 238.0 42.9 239.3 43.7C240.7 44.6 241.7 45.6 241.9 47.2C242.2 49.0 241.6 51.9 240.7 54.6C239.8 57.5 237.3 61.8 236.0 65.0C234.8 68.2 233.6 71.3 233.4 73.7C233.2 75.9 233.8 77.8 234.6 79.5C235.5 81.2 236.8 82.7 238.5 83.9C240.2 85.1 242.4 86.2 244.6 86.6C246.8 87.0 249.2 87.1 251.8 86.2C254.4 85.2 257.4 83.0 260.5 80.5C263.8 77.9 268.0 73.7 271.7 70.6C275.3 67.6 278.7 64.4 282.4 62.3C286.0 60.1 289.7 59.0 293.6 57.9C297.6 56.7 302.6 55.9 306.0 55.6C309.0 55.2 312.0 55.2 313.9 55.6C315.5 55.9 316.5 57.0 317.3 58.0C318.1 59.1 319.2 60.5 318.6 61.9C317.7 64.0 314.6 67.8 311.7 71.0C308.1 75.0 301.2 81.2 297.2 85.3C293.5 89.2 289.9 92.9 287.9 95.8C286.4 98.0 285.9 100.0 285.3 102.4C284.7 104.8 284.4 107.6 284.4 110.3C284.3 113.0 284.4 115.9 284.9 118.5C285.5 121.1 286.4 123.6 287.7 126.0C289.0 128.5 290.2 130.9 292.6 133.1C296.1 136.2 302.4 140.7 308.7 144.8C315.8 149.5 328.3 157.2 335.4 161.2C341.1 164.4 347.6 168.0 351.0 168.8C353.0 169.3 354.4 167.8 355.7 166.2C357.5 164.1 359.7 160.0 361.6 155.9C363.6 151.6 366.4 145.8 367.7 140.3C368.9 134.9 369.7 129.7 369.3 123.2C368.8 116.6 366.8 108.2 364.9 101.1C363.0 93.9 360.3 86.2 357.8 80.3C355.4 74.6 352.7 70.3 349.9 66.0C347.0 61.8 344.0 58.1 340.8 55.0C337.6 51.9 335.0 49.6 330.8 47.4C326.5 45.1 321.3 43.4 315.2 41.5C309.1 39.6 301.4 37.9 293.8 36.1C286.2 34.3 278.0 32.5 269.6 30.7C261.3 28.8 251.5 26.4 243.7 25.1C235.9 23.7 229.1 22.9 222.8 22.6C216.5 22.4 212.3 22.3 206.1 23.6C189.9 26.9 149.7 36.8 125.5 43.0Z",
  },
];

const quiz = [
  {
    q: "Who won the very first world championship in 1950?",
    options: ["Juan Manuel Fangio", "Giuseppe Farina", "Alberto Ascari", "Stirling Moss"],
    answer: 1,
    note: "Farina took it with Alfa Romeo. Fangio was second.",
  },
  {
    q: "Which team has the most constructors' titles?",
    options: ["McLaren", "Williams", "Ferrari", "Mercedes"],
    answer: 2,
    note: "Ferrari has 16 constructors' titles.",
  },
  {
    q: "Who won the 2008 title by a single point?",
    options: ["Lewis Hamilton", "Felipe Massa", "Kimi Räikkönen", "Fernando Alonso"],
    answer: 0,
    note: "Hamilton passed Timo Glock on the last lap in Brazil.",
  },
  {
    q: "How many world titles did Michael Schumacher win?",
    options: ["5", "6", "7", "8"],
    answer: 2,
    note: "Seven, which Hamilton later matched.",
  },
  {
    q: "Who is the youngest world champion in F1 history?",
    options: ["Sebastian Vettel", "Max Verstappen", "Lando Norris", "Kimi Antonelli"],
    answer: 3,
    note: "Antonelli was 20 years and 68 days old when he clinched the 2026 title.",
  },
];

/* Small helpers */

// Adds a "title number" to each season, like Hamilton's 3rd title
function buildRows() {
  const seen = {};
  return champions.map(([year, driver, team]) => {
    seen[driver] = (seen[driver] || 0) + 1;
    return { year, driver, team, titleNo: seen[driver] };
  });
}

const rows = buildRows();

// Drivers with 3+ titles, biggest first
function topDrivers() {
  const counts = {};
  champions.forEach(([, driver]) => {
    counts[driver] = (counts[driver] || 0) + 1;
  });
  return Object.entries(counts)
    .filter(([, n]) => n >= 3)
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
}

/* Components */

function Header() {
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState("");
  const bar = useRef(null);

  const links = [
    ["eras", "Eras", "Eight decades, from the 1950s to today"],
    ["champions", "Champions", "Every world champion, searchable"],
    ["legends", "Legends", "The drivers people still talk about"],
    ["circuits", "Circuits", "Six famous tracks with a car going round"],
    ["records", "Records", "The numbers nobody has beaten yet"],
    ["quiz", "Quiz", "Test what you remember"],
  ];

  useEffect(() => {
    const ids = ["top"].concat(links.map((l) => l[0]));
    const seen = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) setCurrent(e.target.id === "top" ? "" : e.target.id);
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) seen.observe(el);
    });
    return () => seen.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => { if (e.key === "Escape") setOpen(false); };
    const onDown = (e) => { if (bar.current && !bar.current.contains(e.target)) setOpen(false); };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("touchstart", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("touchstart", onDown);
    };
  }, [open]);

  const mark = (id) => (current === id ? "true" : undefined);

  return h("header", { className: "site-header", ref: bar },
    h("div", { className: "wrap bar" },
      h("a", { className: "logo", href: "#top", onClick: () => setOpen(false) },
        h("span", { className: "logo-box" }, "F1"),
        "History"
      ),
      h("div", { className: "bar-right" },
        h("button", {
          className: "menu-btn" + (open ? " open" : ""),
          type: "button",
          "aria-expanded": open,
          "aria-controls": "site-menu",
          "aria-label": open ? "Close menu" : "Open menu",
          onClick: () => setOpen(!open),
        }, h("span", { className: "menu-icon", "aria-hidden": "true" }))
      )
    ),
    h("nav", { id: "site-menu", className: "menu-panel" + (open ? " open" : ""), "aria-label": "All sections" },
      h("div", { className: "wrap" },
        h("ul", { className: "menu-grid" },
          links.map(([id, label, text]) =>
            h("li", { key: id },
              h("a", { href: "#" + id, "aria-current": mark(id), onClick: () => setOpen(false) },
                h("span", { className: "menu-text" },
                  h("strong", null, label),
                  h("small", null, text)
                )
              )
            )
          )
        )
      )
    )
  );
}

function Hero() {
  const driverCount = new Set(champions.map((c) => c[1])).size;

  return h("section", { className: "hero", id: "top" },
    h("div", { className: "wrap" },
      h("p", { className: "eyebrow" }, "1950 to today"),
      h("h1", null, champions.length + " seasons of ", h("span", { className: "red" }, "going flat out")),
      h("p", { className: "lead" },
        "A quick tour through Formula 1: how the cars changed, who won, and the people and records people still talk about."
      ),
      h("ul", { className: "stats" },
        h("li", null, h("strong", null, champions.length), h("span", null, "seasons so far")),
        h("li", null, h("strong", null, driverCount), h("span", null, "different champions")),
        h("li", null, h("strong", null, "7"), h("span", null, "titles, the record"))
      )
    )
  );
}

function Eras() {
  const [active, setActive] = useState(0);
  const era = eras[active];

  return h("section", { className: "section", id: "eras" },
    h("div", { className: "wrap" },
      h("h2", null, "The eras"),
      h("p", { className: "section-intro" }, "Pick a decade to see what the sport looked like back then."),
      h("div", { className: "era-tabs" },
        eras.map((e, i) =>
          h("button", {
            key: e.id,
            type: "button",
            "aria-pressed": i === active,
            onClick: () => setActive(i),
          }, e.label)
        )
      ),
      h("article", { className: "era-card", "aria-live": "polite" },
        h("div", null,
          h("p", { className: "era-years" }, era.years),
          h("h3", null, era.title),
          h("p", null, era.text),
          h("p", { className: "era-champs" }, h("strong", null, "Champions: "), era.champs)
        ),
        h("div", null,
          h("h4", null, "Worth knowing"),
          h("ul", { className: "era-facts" },
            era.facts.map((f) => h("li", { key: f }, f))
          )
        )
      )
    )
  );
}

function Select({ label, value, options, onChange }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const box = useRef(null);
  const list = useRef(null);
  const selected = Math.max(0, options.findIndex((o) => o.value === value));

  useEffect(() => {
    if (!open) return;
    const onDown = (e) => { if (box.current && !box.current.contains(e.target)) setOpen(false); };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("touchstart", onDown);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("touchstart", onDown);
    };
  }, [open]);

  useEffect(() => {
    if (!open || !list.current) return;
    const item = list.current.children[active];
    if (item) item.scrollIntoView({ block: "nearest" });
  }, [open, active]);

  function openList() {
    setActive(selected);
    setOpen(true);
  }

  function pick(i) {
    onChange(options[i].value);
    setOpen(false);
  }

  function onKeyDown(e) {
    const last = options.length - 1;
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      if (!open) return openList();
      setActive(e.key === "ArrowDown" ? Math.min(active + 1, last) : Math.max(active - 1, 0));
    } else if (e.key === "Home" && open) {
      e.preventDefault();
      setActive(0);
    } else if (e.key === "End" && open) {
      e.preventDefault();
      setActive(last);
    } else if ((e.key === "Enter" || e.key === " ") && open) {
      e.preventDefault();
      pick(active);
    } else if (e.key === "Escape" || e.key === "Tab") {
      setOpen(false);
    }
  }

  return h("div", { className: "field", ref: box },
    h("span", { id: "select-label", className: "field-label" }, label),
    h("button", {
      type: "button",
      className: "select-btn" + (open ? " open" : ""),
      "aria-haspopup": "listbox",
      "aria-expanded": open,
      "aria-labelledby": "select-label select-value",
      onClick: () => (open ? setOpen(false) : openList()),
      onKeyDown,
    }, h("span", { id: "select-value" }, options[selected].label)),
    open && h("ul", {
      className: "select-list",
      role: "listbox",
      ref: list,
      "aria-labelledby": "select-label",
    }, options.map((o, i) =>
      h("li", {
        key: o.value,
        role: "option",
        "aria-selected": i === selected,
        className: (i === selected ? "selected " : "") + (i === active ? "active" : ""),
        onMouseEnter: () => setActive(i),
        onClick: () => pick(i),
      }, o.label)
    ))
  );
}

function Champions() {
  const [query, setQuery] = useState("");
  const [decade, setDecade] = useState("all");

  const decades = ["1950", "1960", "1970", "1980", "1990", "2000", "2010", "2020"];

  const shown = useMemo(() => {
    const q = query.trim().toLowerCase();
    return rows.filter((r) => {
      const inDecade = decade === "all" || Math.floor(r.year / 10) * 10 === Number(decade);
      const matches = !q || r.driver.toLowerCase().includes(q) || r.team.toLowerCase().includes(q);
      return inDecade && matches;
    });
  }, [query, decade]);

  const top = useMemo(topDrivers, []);
  const max = top[0][1];

  return h("section", { className: "section", id: "champions" },
    h("div", { className: "wrap" },
      h("h2", null, "Every world champion"),
      h("p", { className: "section-intro" }, "Search by driver or team, or narrow it down to one decade."),
      h("div", { className: "filters" },
        h("label", null, "Search",
          h("input", {
            type: "search",
            value: query,
            placeholder: "Try Hamilton or Ferrari",
            onChange: (e) => setQuery(e.target.value),
          })
        ),
        h(Select, {
          label: "Decade",
          value: decade,
          onChange: setDecade,
          options: [{ value: "all", label: "All decades" }].concat(decades.map((d) => ({ value: d, label: d + "s" }))),
        })
      ),
      h("p", { className: "count", "aria-live": "polite" }, "Showing " + shown.length + " of " + rows.length + " seasons"),
      h("div", { className: "champs-layout" },
        h("div", { className: "table-wrap", tabIndex: 0, role: "region", "aria-label": "Champions table" },
          shown.length === 0
            ? h("p", { className: "empty" }, "No seasons match that search.")
            : h("table", null,
                h("caption", null, "World Drivers' Champions by season"),
                h("thead", null,
                  h("tr", null,
                    h("th", { scope: "col" }, "Year"),
                    h("th", { scope: "col" }, "Driver"),
                    h("th", { scope: "col" }, "Team"),
                    h("th", { scope: "col" }, "Title no.")
                  )
                ),
                h("tbody", null,
                  shown.map((r) =>
                    h("tr", { key: r.year },
                      h("td", { className: "year" }, r.year),
                      h("td", null, r.driver),
                      h("td", null, r.team),
                      h("td", { className: "num" }, "#" + r.titleNo)
                    )
                  )
                )
              )
        ),
        h("div", { className: "titles-box" },
          h("h3", null, "Most titles"),
          h("ul", { className: "bars" },
            top.map(([name, n]) =>
              h("li", { key: name },
                h("span", null, name),
                h("span", { className: "bar-track", "aria-hidden": "true" },
                  h("span", { className: "bar-fill", style: { display: "block", width: (n / max) * 100 + "%" } })
                ),
                h("b", null, n)
              )
            )
          )
        )
      )
    )
  );
}

function Legends() {
  return h("section", { className: "section", id: "legends" },
    h("div", { className: "wrap" },
      h("h2", null, "The legends"),
      h("p", { className: "section-intro" }, "Eight drivers who left a mark on the sport. Win counts are rounded for the ones still racing."),
      h("div", { className: "cards" },
        legends.map((l) =>
          h("div", { className: "card", key: l.name },
            h("h3", null, l.name),
            h("p", { className: "meta" }, l.meta),
            h("p", null, l.text),
            h("dl", null,
              h("div", null, h("dt", null, "Titles"), h("dd", null, l.titles)),
              h("div", null, h("dt", null, "Wins"), h("dd", null, l.wins))
            )
          )
        )
      )
    )
  );
}

function Circuits() {
  const [index, setIndex] = useState(0);
  const track = tracks[index];
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  return h("section", { className: "section", id: "circuits" },
    h("div", { className: "wrap" },
      h("h2", null, "The circuits"),
      h("p", { className: "section-intro" }, "Six famous tracks. Pick one and watch a car go round."),
      h("div", { className: "era-tabs" },
        tracks.map((t, i) =>
          h("button", {
            key: t.id,
            type: "button",
            "aria-pressed": i === index,
            onClick: () => setIndex(i),
          }, t.name)
        )
      ),
      h("div", { className: "track-card" },
        h("div", { className: "stage" },
          h("div", { className: "tilt" },
            h("svg", { viewBox: "0 0 400 260", role: "img", "aria-label": "Outline of the " + track.name + " circuit" },
              [3, 2, 1].map((depth) =>
                h("path", { key: depth, className: "track-depth", d: track.path, transform: "translate(0 " + depth + ")" })
              ),
              h("path", { className: "track-top", d: track.path }),
              h("g", { transform: "translate(" + track.start[0] + " " + track.start[1] + ") rotate(" + track.start[2] + ")" },
                h("line", { className: "finish-white", x1: 0, y1: -6, x2: 0, y2: 6 }),
                h("line", { className: "finish-black", x1: 0, y1: -6, x2: 0, y2: 6 })
              ),
              !reduceMotion && h("circle", { className: "car", r: 3.5 },
                h("animateMotion", { dur: Math.round(track.km * 2.2) + "s", repeatCount: "indefinite", path: track.path })
              )
            )
          )
        ),
        h("div", { className: "track-info" },
          h("h3", null, track.name),
          h("p", { className: "era-years" }, track.place),
          h("p", null, track.note),
          h("dl", null,
            h("div", null, h("dt", null, "Lap length"), h("dd", null, track.km.toFixed(2) + " km")),
            h("div", null, h("dt", null, "First F1 race"), h("dd", null, track.since))
          )
        )
      )
    )
  );
}

function Records() {
  return h("section", { className: "section", id: "records" },
    h("div", { className: "wrap" },
      h("h2", null, "Records and oddities"),
      h("p", { className: "section-intro" }, "A few numbers that say a lot."),
      h("div", { className: "records" },
        records.map((r) =>
          h("div", { className: "record", key: r.big },
            h("strong", null, r.big),
            h("span", null, r.text)
          )
        )
      )
    )
  );
}

function Quiz() {
  const [step, setStep] = useState(0);
  const [picked, setPicked] = useState(null);
  const [score, setScore] = useState(0);

  const done = step >= quiz.length;

  function choose(i) {
    if (picked !== null) return;
    setPicked(i);
    if (i === quiz[step].answer) setScore(score + 1);
  }

  function next() {
    setPicked(null);
    setStep(step + 1);
  }

  function restart() {
    setStep(0);
    setPicked(null);
    setScore(0);
  }

  let body;
  if (done) {
    body = h("div", null,
      h("p", { className: "quiz-step" }, "All done"),
      h("p", { className: "score" }, score + " / " + quiz.length),
      h("p", { className: "feedback" },
        score === quiz.length ? "Perfect lap. You know your F1." : score >= 3 ? "Solid result, just a little off the pace." : "Plenty of room to improve, read the sections above and try again."
      ),
      h("button", { type: "button", className: "btn", onClick: restart }, "Play again")
    );
  } else {
    const item = quiz[step];
    body = h("div", null,
      h("p", { className: "quiz-step" }, "Question " + (step + 1) + " of " + quiz.length),
      h("h3", null, item.q),
      h("div", { className: "answers" },
        item.options.map((opt, i) => {
          let cls = "";
          if (picked !== null && i === item.answer) cls = "right";
          else if (picked === i) cls = "wrong";
          return h("button", {
            key: opt,
            type: "button",
            className: cls,
            disabled: picked !== null,
            onClick: () => choose(i),
          }, opt);
        })
      ),
      h("p", { className: "feedback", "aria-live": "polite" },
        picked === null ? "" : (picked === item.answer ? "Correct. " : "Not quite. ") + item.note
      ),
      picked !== null && h("button", { type: "button", className: "btn", onClick: next },
        step === quiz.length - 1 ? "See my score" : "Next question"
      )
    );
  }

  return h("section", { className: "section", id: "quiz" },
    h("div", { className: "wrap" },
      h("h2", null, "Test yourself"),
      h("p", { className: "section-intro" }, "Five quick questions based on what's on this page."),
      h("div", { className: "quiz" }, body)
    )
  );
}

function Footer() {
  return h("footer", null,
    h("div", { className: "wrap" },
      h("p", null, "Champions data runs through the 2026 season. Win totals are approximate for drivers still racing."),
      h("p", null, "Track outlines are simplified from bacinger/f1-circuits (MIT License, © Tomislav Bacinger)."),
      h("p", { className: "copyright" }, "© " + new Date().getFullYear() + " Denis Bajrami. All rights reserved.")
    )
  );
}

function App() {
  return h(React.Fragment, null,
    h("a", { className: "skip", href: "#main" }, "Skip to content"),
    h(Header),
    h("main", { id: "main" },
      h(Hero),
      h(Eras),
      h(Champions),
      h(Legends),
      h(Circuits),
      h(Records),
      h(Quiz)
    ),
    h(Footer)
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(h(App));