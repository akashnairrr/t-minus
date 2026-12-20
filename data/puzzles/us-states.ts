import { defineCategory } from "./build";
import tiers from "../tiers/us-states";

// Tags: em / wm = east / west of the Mississippi River, at = Atlantic coast, o13 = one of the
// 13 original colonies, ne / we / so = Census Northeast / West / South, mt = Mountain West,
// j50 / j89 = became a state in 1850 / 1889 or later, cs = joined the Confederacy,
// gf = Gulf of Mexico coast, tw = two-word name
const data = `
em so cs gf: Alabama | AL
wm we j50 j89: Alaska | AK
wm we mt j50 j89: Arizona | AZ
wm so cs: Arkansas | AR
wm we j50: California | CA
wm we mt j50: Colorado | CO
em at o13 ne: Connecticut | CT
em at o13 so: Delaware | DE
em at so cs gf: Florida | FL
em at o13 so cs: Georgia | GA
wm we j50 j89: Hawaii | HI
wm we mt j50 j89: Idaho | ID
em: Illinois | IL
em: Indiana | IN
wm: Iowa | IA
wm j50: Kansas | KS
em so: Kentucky | KY
wm so cs gf: Louisiana | LA
em at ne: Maine | ME
em at o13 so: Maryland | MD
em at o13 ne: Massachusetts | MA
em: Michigan | MI
wm j50: Minnesota | MN
em so cs gf: Mississippi | MS
wm: Missouri | MO
wm we mt j50 j89: Montana | MT
wm j50: Nebraska | NE
wm we mt j50: Nevada | NV
em at o13 ne tw: New Hampshire | NH
em at o13 ne tw: New Jersey | NJ
wm we mt j50 j89 tw: New Mexico | NM
em at o13 ne tw: New York | New York State | NY
em at o13 so cs tw: North Carolina | NC
wm j50 j89 tw: North Dakota | ND
em: Ohio | OH
wm j50 j89 so: Oklahoma | OK
wm we j50: Oregon | OR
em o13 ne: Pennsylvania | PA
em at o13 ne tw: Rhode Island | RI
em at o13 so cs tw: South Carolina | SC
wm j50 j89 tw: South Dakota | SD
em so cs: Tennessee | TN
wm so cs gf: Texas | TX
wm we mt j50 j89: Utah | UT
em ne: Vermont | VT
em at o13 so cs: Virginia | VA
wm we j50 j89: Washington | Washington State | WA
em j50 so tw: West Virginia | WV
em: Wisconsin | WI
wm we mt j50 j89: Wyoming | WY
`;

export const usStates = defineCategory({
  slug: "us-states",
  name: "US States",
  data,
  tiers,
  sets: [
    [
      ["*", "Name a US state."],
      ["-at", "Name a US state without an Atlantic coastline."],
      ["-o13", "Name a US state that wasn't one of the 13 original colonies."],
      ["-ne", "Name a US state outside the Northeast."],
      ["-tw", "Name a US state with a one-word name."],
      ["o13 at", "Name one of the original 13 states that has an Atlantic coastline."],
      ["ne", "Name a state in the Northeast (New England plus New York, New Jersey and Pennsylvania)."],
    ],
    [
      ["*", "Name a US state."],
      ["-j50", "Name a state that joined the Union before 1850."],
      ["-so", "Name a US state outside the South."],
      ["-cs", "Name a US state that never joined the Confederacy."],
      ["-at", "Name a US state without an Atlantic coastline."],
      ["we j89", "Name a Western state that joined the Union in 1889 or later."],
      ["mt", "Name a Mountain West state (from Montana and Idaho down to Arizona and New Mexico)."],
    ],
    [
      ["*", "Name a US state."],
      ["-cs", "Name a US state that never joined the Confederacy."],
      ["-gf", "Name a US state that isn't on the Gulf of Mexico."],
      ["-tw", "Name a US state with a one-word name."],
      ["-o13", "Name a US state that wasn't one of the 13 original colonies."],
      ["cs", "Name a state that joined the Confederacy."],
      ["tw", "Name a state with a two-word name."],
    ],
  ],
});
