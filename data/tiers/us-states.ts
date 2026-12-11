// Answer tiers for the scored prompts (see data/puzzles/build.ts). Drafted from Wikipedia page
// views by scripts/tiers.ts, then edited by hand. Answers not listed are obvious.
const tiers = `
[us-states-1 #1] Name a US state.
uncommon: North Carolina | Minnesota | Washington | New Mexico | Wisconsin | Wyoming | Virginia | Alabama | Missouri | Kansas | Illinois | Maine | Colorado | Montana | Connecticut | Louisiana | Maryland | Arizona | Tennessee | Iowa
rare: Utah | Vermont | Oregon | Kentucky | Rhode Island | Oklahoma | New Hampshire | West Virginia | South Carolina | Nebraska | Indiana | Arkansas | Delaware | Nevada | Idaho | North Dakota | South Dakota

[us-states-1 #2] Name a US state without an Atlantic coastline.
uncommon: Washington | New Mexico | Wisconsin | Wyoming | Alabama | Missouri | Kansas | Illinois | Colorado | Montana | Louisiana | Arizona | Tennessee | Iowa
rare: Utah | Vermont | Oregon | Kentucky | Oklahoma | West Virginia | Nebraska | Indiana | Arkansas | Nevada | Idaho | North Dakota | South Dakota

[us-states-1 #3] Name a US state that wasn't one of the 13 original colonies.
uncommon: Washington | New Mexico | Wisconsin | Wyoming | Alabama | Missouri | Kansas | Illinois | Maine | Colorado | Montana | Louisiana | Arizona | Tennessee | Iowa
rare: Utah | Vermont | Oregon | Kentucky | Oklahoma | West Virginia | Nebraska | Indiana | Arkansas | Nevada | Idaho | North Dakota | South Dakota

[us-states-1 #4] Name a US state outside the Northeast.
uncommon: Minnesota | Washington | New Mexico | Wisconsin | Wyoming | Virginia | Alabama | Missouri | Kansas | Illinois | Colorado | Montana | Louisiana | Maryland | Arizona | Tennessee
rare: Iowa | Utah | Oregon | Kentucky | Oklahoma | West Virginia | South Carolina | Nebraska | Indiana | Arkansas | Delaware | Nevada | Idaho | North Dakota | South Dakota

[us-states-1 #5] Name a US state with a one-word name.
uncommon: Massachusetts | Minnesota | Washington | Wisconsin | Wyoming | Virginia | Alabama | Missouri | Kansas | Illinois | Maine | Colorado | Montana | Connecticut | Louisiana | Maryland
rare: Arizona | Tennessee | Iowa | Utah | Vermont | Oregon | Kentucky | Oklahoma | Nebraska | Indiana | Arkansas | Delaware | Nevada | Idaho

[us-states-2 #1] Name a US state.
uncommon: North Carolina | Minnesota | Washington | New Mexico | Wisconsin | Wyoming | Virginia | Alabama | Missouri | Kansas | Illinois | Maine | Colorado | Montana | Connecticut | Louisiana | Maryland | Arizona | Tennessee | Iowa
rare: Utah | Vermont | Oregon | Kentucky | Rhode Island | Oklahoma | New Hampshire | West Virginia | South Carolina | Nebraska | Indiana | Arkansas | Delaware | Nevada | Idaho | North Dakota | South Dakota

[us-states-2 #2] Name a state that joined the Union before 1850.
uncommon: Massachusetts | New Jersey | North Carolina | Wisconsin | Virginia | Alabama | Missouri | Illinois | Maine | Connecticut | Louisiana | Maryland
rare: Tennessee | Iowa | Vermont | Kentucky | Rhode Island | New Hampshire | South Carolina | Indiana | Arkansas | Delaware

[us-states-2 #3] Name a US state outside the South.
uncommon: Minnesota | Washington | New Mexico | Wisconsin | Wyoming | Missouri | Kansas | Illinois | Maine | Colorado | Montana | Connecticut | Arizona | Iowa
rare: Utah | Vermont | Oregon | Rhode Island | New Hampshire | Nebraska | Indiana | Nevada | Idaho | North Dakota | South Dakota

[us-states-2 #4] Name a US state that never joined the Confederacy.
uncommon: Washington | New Mexico | Wisconsin | Wyoming | Missouri | Kansas | Illinois | Maine | Colorado | Montana | Connecticut | Maryland | Arizona | Iowa | Utah | Vermont
rare: Oregon | Kentucky | Rhode Island | Oklahoma | New Hampshire | West Virginia | Nebraska | Indiana | Delaware | Nevada | Idaho | North Dakota | South Dakota

[us-states-2 #5] Name a US state without an Atlantic coastline.
uncommon: Washington | New Mexico | Wisconsin | Wyoming | Alabama | Missouri | Kansas | Illinois | Colorado | Montana | Louisiana | Arizona | Tennessee | Iowa
rare: Utah | Vermont | Oregon | Kentucky | Oklahoma | West Virginia | Nebraska | Indiana | Arkansas | Nevada | Idaho | North Dakota | South Dakota

[us-states-3 #1] Name a US state.
uncommon: North Carolina | Minnesota | Washington | New Mexico | Wisconsin | Wyoming | Virginia | Alabama | Missouri | Kansas | Illinois | Maine | Colorado | Montana | Connecticut | Louisiana | Maryland | Arizona | Tennessee | Iowa
rare: Utah | Vermont | Oregon | Kentucky | Rhode Island | Oklahoma | New Hampshire | West Virginia | South Carolina | Nebraska | Indiana | Arkansas | Delaware | Nevada | Idaho | North Dakota | South Dakota

[us-states-3 #2] Name a US state that never joined the Confederacy.
uncommon: Washington | New Mexico | Wisconsin | Wyoming | Missouri | Kansas | Illinois | Maine | Colorado | Montana | Connecticut | Maryland | Arizona | Iowa | Utah | Vermont
rare: Oregon | Kentucky | Rhode Island | Oklahoma | New Hampshire | West Virginia | Nebraska | Indiana | Delaware | Nevada | Idaho | North Dakota | South Dakota

[us-states-3 #3] Name a US state that isn't on the Gulf of Mexico.
uncommon: Minnesota | Washington | New Mexico | Wisconsin | Wyoming | Virginia | Missouri | Kansas | Illinois | Maine | Colorado | Montana | Connecticut | Maryland | Arizona | Tennessee | Iowa | Utah
rare: Vermont | Oregon | Kentucky | Rhode Island | Oklahoma | New Hampshire | West Virginia | South Carolina | Nebraska | Indiana | Arkansas | Delaware | Nevada | Idaho | North Dakota | South Dakota

[us-states-3 #4] Name a US state with a one-word name.
uncommon: Massachusetts | Minnesota | Washington | Wisconsin | Wyoming | Virginia | Alabama | Missouri | Kansas | Illinois | Maine | Colorado | Montana | Connecticut | Louisiana | Maryland
rare: Arizona | Tennessee | Iowa | Utah | Vermont | Oregon | Kentucky | Oklahoma | Nebraska | Indiana | Arkansas | Delaware | Nevada | Idaho

[us-states-3 #5] Name a US state that wasn't one of the 13 original colonies.
uncommon: Washington | New Mexico | Wisconsin | Wyoming | Alabama | Missouri | Kansas | Illinois | Maine | Colorado | Montana | Louisiana | Arizona | Tennessee | Iowa
rare: Utah | Vermont | Oregon | Kentucky | Oklahoma | West Virginia | Nebraska | Indiana | Arkansas | Nevada | Idaho | North Dakota | South Dakota
`;
export default tiers;
