// Answer tiers for the scored prompts (see data/puzzles/build.ts). Drafted from Wikipedia page
// views by scripts/tiers.ts, then edited by hand. Answers not listed are obvious.
const tiers = `
[breads-1 #1] Name a kind of bread.
uncommon: Pupusa | Pan de Muerto | Monkey Bread | Biscuit | Banana Bread | Manakish | Pao de Queijo | Mantou | Concha | Hot Cross Bun | Kaiser Roll | Sopaipilla | Appam | Lefse | Bialy | Dinner Roll | Roti Canai | Melon Pan | Simit | Puri | Milk Bread | Gordita | Bara Brith | Teacake | Knackebrod | Kulcha | Uttapam | Parker House Roll | Ka'ak | Bolillo | Bap | Fougasse | Anpan | White Bread | Puran Poli | Oatcake | Wholemeal Bread | Piadina | Markook | Grissini | Bhatura | Malt Loaf | Rugbrod | Schiacciata | Sheermal | Boule | Malawach | Bao | Bhakri | Pane Carasau | Thepla | Sangak | Rumali Roti | Multigrain Bread | Dosa | Matzo | Pav
rare: Youtiao | Schwarzbrot | Pandoro | Langos | Bakarkhani | Chipa | Luchi | Lahoh | Taftan | Zopf | Michetta | Bazlama | Ficelle | Scallion Pancake | Pathiri | Damper | Bannock | Khubz | Batard | Pide | Brotchen | Bloomer | Babka | Barbari | Colomba | Telera | Pagnotta | Missi Roti | Tandoori Roti | Makki di Roti | Bajra Roti | Jowar Roti | Pain de Campagne | Pain de Mie | Vollkornbrot | Chelsea Bun | Cottage Loaf | Pan Dulce | Rosca de Reyes | Borodinsky | Fry Bread

[breads-1 #2] Name a flatbread.
uncommon: Pupusa | Roti Canai | Puri | Gordita | Knackebrod | Kulcha | Uttapam | Fougasse | Puran Poli | Oatcake | Piadina | Markook | Bhatura | Schiacciata | Sheermal | Malawach | Bhakri | Pane Carasau | Thepla | Sangak | Rumali Roti | Dosa | Matzo
rare: Bakarkhani | Luchi | Lahoh | Taftan | Bazlama | Scallion Pancake | Pathiri | Bannock | Khubz | Pide | Barbari | Missi Roti | Tandoori Roti | Makki di Roti | Bajra Roti | Jowar Roti

[breads-1 #3] Name a bread that isn't Indian.
uncommon: Pupusa | Pan de Muerto | Monkey Bread | Soda Bread | Biscuit | Banana Bread | Manakish | Pao de Queijo | Mantou | Concha | Hot Cross Bun | Kaiser Roll | Sopaipilla | Lefse | Bialy | Dinner Roll | Roti Canai | Melon Pan | Simit | Milk Bread | Gordita | Bara Brith | Teacake | Knackebrod | Parker House Roll | Ka'ak | Bolillo | Bap | Fougasse | Anpan | White Bread | Oatcake | Wholemeal Bread | Piadina | Markook | Grissini | Malt Loaf | Rugbrod | Schiacciata | Boule | Malawach | Bao | Multigrain Bread | Matzo
rare: Youtiao | Schwarzbrot | Pandoro | Langos | Pane Carasau | Sangak | Chipa | Lahoh | Taftan | Zopf | Michetta | Bazlama | Ficelle | Scallion Pancake | Damper | Bannock | Khubz | Batard | Pide | Brotchen | Bloomer | Babka | Barbari | Colomba | Telera | Pagnotta | Pain de Campagne | Pain de Mie | Vollkornbrot | Chelsea Bun | Cottage Loaf | Pan Dulce | Rosca de Reyes | Borodinsky | Fry Bread

[breads-1 #4] Name an Indian, Middle Eastern or Turkish bread.
uncommon: Kulcha | Uttapam | Ka'ak | Puran Poli | Markook | Bhatura | Sheermal | Bhakri | Thepla | Sangak | Rumali Roti | Bakarkhani | Luchi | Taftan | Dosa | Pav
rare: Bazlama | Pathiri | Khubz | Pide | Barbari | Missi Roti | Tandoori Roti | Makki di Roti | Bajra Roti | Jowar Roti

[breads-1 #5] Name a bread that isn't a flatbread.
uncommon: Pan de Muerto | Monkey Bread | Soda Bread | Biscuit | Banana Bread | Pao de Queijo | Mantou | Concha | Hot Cross Bun | Kaiser Roll | Sopaipilla | Bialy | Dinner Roll | Melon Pan | Simit | Milk Bread | Bara Brith | Teacake | Parker House Roll | Ka'ak | Bolillo | Bap | Anpan | White Bread | Wholemeal Bread | Grissini | Malt Loaf | Rugbrod | Boule | Bao | Multigrain Bread | Pav
rare: Youtiao | Schwarzbrot | Pandoro | Langos | Chipa | Zopf | Michetta | Ficelle | Damper | Batard | Brotchen | Bloomer | Babka | Colomba | Telera | Pagnotta | Pain de Campagne | Pain de Mie | Vollkornbrot | Chelsea Bun | Cottage Loaf | Pan Dulce | Rosca de Reyes | Borodinsky | Fry Bread

[breads-2 #1] Name a kind of bread.
uncommon: Pupusa | Pan de Muerto | Monkey Bread | Biscuit | Banana Bread | Manakish | Pao de Queijo | Mantou | Concha | Hot Cross Bun | Kaiser Roll | Sopaipilla | Appam | Lefse | Bialy | Dinner Roll | Roti Canai | Melon Pan | Simit | Puri | Milk Bread | Gordita | Bara Brith | Teacake | Knackebrod | Kulcha | Uttapam | Parker House Roll | Ka'ak | Bolillo | Bap | Fougasse | Anpan | White Bread | Puran Poli | Oatcake | Wholemeal Bread | Piadina | Markook | Grissini | Bhatura | Malt Loaf | Rugbrod | Schiacciata | Sheermal | Boule | Malawach | Bao | Bhakri | Pane Carasau | Thepla | Sangak | Rumali Roti | Multigrain Bread | Dosa | Matzo | Pav
rare: Youtiao | Schwarzbrot | Pandoro | Langos | Bakarkhani | Chipa | Luchi | Lahoh | Taftan | Zopf | Michetta | Bazlama | Ficelle | Scallion Pancake | Pathiri | Damper | Bannock | Khubz | Batard | Pide | Brotchen | Bloomer | Babka | Barbari | Colomba | Telera | Pagnotta | Missi Roti | Tandoori Roti | Makki di Roti | Bajra Roti | Jowar Roti | Pain de Campagne | Pain de Mie | Vollkornbrot | Chelsea Bun | Cottage Loaf | Pan Dulce | Rosca de Reyes | Borodinsky | Fry Bread

[breads-2 #2] Name a bread that isn't a flatbread.
uncommon: Pan de Muerto | Monkey Bread | Soda Bread | Biscuit | Banana Bread | Pao de Queijo | Mantou | Concha | Hot Cross Bun | Kaiser Roll | Sopaipilla | Bialy | Dinner Roll | Melon Pan | Simit | Milk Bread | Bara Brith | Teacake | Parker House Roll | Ka'ak | Bolillo | Bap | Anpan | White Bread | Wholemeal Bread | Grissini | Malt Loaf | Rugbrod | Boule | Bao | Multigrain Bread | Pav
rare: Youtiao | Schwarzbrot | Pandoro | Langos | Chipa | Zopf | Michetta | Ficelle | Damper | Batard | Brotchen | Bloomer | Babka | Colomba | Telera | Pagnotta | Pain de Campagne | Pain de Mie | Vollkornbrot | Chelsea Bun | Cottage Loaf | Pan Dulce | Rosca de Reyes | Borodinsky | Fry Bread

[breads-2 #3] Name a sweet or enriched bread, or a roll or bun.
uncommon: Pan de Muerto | Monkey Bread | Biscuit | Banana Bread | Pao de Queijo | Mantou | Concha | Hot Cross Bun | Kaiser Roll | Bialy | Dinner Roll | Melon Pan | Simit | Milk Bread | Bara Brith | Teacake | Parker House Roll | Bolillo | Bap | Anpan | Pav
rare: Pandoro | Puran Poli | Malt Loaf | Sheermal | Bao | Zopf | Michetta | Brotchen | Babka | Colomba | Telera | Chelsea Bun | Pan Dulce | Rosca de Reyes

[breads-2 #4] Name a French, Italian, German, Austrian, British or Irish bread.
uncommon: English Muffin | Soda Bread | Hot Cross Bun | Kaiser Roll | Bara Brith | Teacake | Bap | Fougasse | Oatcake | Piadina | Grissini | Malt Loaf | Schiacciata | Boule
rare: Schwarzbrot | Pandoro | Pane Carasau | Zopf | Michetta | Ficelle | Bannock | Batard | Brotchen | Bloomer | Colomba | Pagnotta | Pain de Campagne | Pain de Mie | Vollkornbrot | Chelsea Bun | Cottage Loaf

[breads-2 #5] Name a bread that isn't sweet or enriched.
uncommon: Pupusa | Pao de Queijo | Mantou | Kaiser Roll | Sopaipilla | Appam | Lefse | Bialy | Dinner Roll | Roti Canai | Simit | Puri | Gordita | Knackebrod | Kulcha | Uttapam | Parker House Roll | Ka'ak | Bolillo | Bap | Fougasse | White Bread | Oatcake | Wholemeal Bread | Piadina | Markook | Grissini | Bhatura | Rugbrod | Schiacciata | Boule | Malawach | Bao | Bhakri | Pane Carasau | Thepla | Sangak | Rumali Roti | Bakarkhani | Chipa | Luchi | Multigrain Bread | Dosa | Matzo | Pav
rare: Youtiao | Schwarzbrot | Langos | Lahoh | Taftan | Michetta | Bazlama | Ficelle | Scallion Pancake | Pathiri | Damper | Bannock | Khubz | Batard | Pide | Brotchen | Bloomer | Barbari | Telera | Pagnotta | Missi Roti | Tandoori Roti | Makki di Roti | Bajra Roti | Jowar Roti | Pain de Campagne | Pain de Mie | Vollkornbrot | Cottage Loaf | Borodinsky | Fry Bread

[breads-3 #1] Name a kind of bread.
uncommon: Pupusa | Pan de Muerto | Monkey Bread | Biscuit | Banana Bread | Manakish | Pao de Queijo | Mantou | Concha | Hot Cross Bun | Kaiser Roll | Sopaipilla | Appam | Lefse | Bialy | Dinner Roll | Roti Canai | Melon Pan | Simit | Puri | Milk Bread | Gordita | Bara Brith | Teacake | Knackebrod | Kulcha | Uttapam | Parker House Roll | Ka'ak | Bolillo | Bap | Fougasse | Anpan | White Bread | Puran Poli | Oatcake | Wholemeal Bread | Piadina | Markook | Grissini | Bhatura | Malt Loaf | Rugbrod | Schiacciata | Sheermal | Boule | Malawach | Bao | Bhakri | Pane Carasau | Thepla | Sangak | Rumali Roti | Multigrain Bread | Dosa | Matzo | Pav
rare: Youtiao | Schwarzbrot | Pandoro | Langos | Bakarkhani | Chipa | Luchi | Lahoh | Taftan | Zopf | Michetta | Bazlama | Ficelle | Scallion Pancake | Pathiri | Damper | Bannock | Khubz | Batard | Pide | Brotchen | Bloomer | Babka | Barbari | Colomba | Telera | Pagnotta | Missi Roti | Tandoori Roti | Makki di Roti | Bajra Roti | Jowar Roti | Pain de Campagne | Pain de Mie | Vollkornbrot | Chelsea Bun | Cottage Loaf | Pan Dulce | Rosca de Reyes | Borodinsky | Fry Bread

[breads-3 #2] Name a bread that isn't sweet or enriched.
uncommon: Pupusa | Pao de Queijo | Mantou | Kaiser Roll | Sopaipilla | Appam | Lefse | Bialy | Dinner Roll | Roti Canai | Simit | Puri | Gordita | Knackebrod | Kulcha | Uttapam | Parker House Roll | Ka'ak | Bolillo | Bap | Fougasse | White Bread | Oatcake | Wholemeal Bread | Piadina | Markook | Grissini | Bhatura | Rugbrod | Schiacciata | Boule | Malawach | Bao | Bhakri | Pane Carasau | Thepla | Sangak | Rumali Roti | Bakarkhani | Chipa | Luchi | Multigrain Bread | Dosa | Matzo | Pav
rare: Youtiao | Schwarzbrot | Langos | Lahoh | Taftan | Michetta | Bazlama | Ficelle | Scallion Pancake | Pathiri | Damper | Bannock | Khubz | Batard | Pide | Brotchen | Bloomer | Barbari | Telera | Pagnotta | Missi Roti | Tandoori Roti | Makki di Roti | Bajra Roti | Jowar Roti | Pain de Campagne | Pain de Mie | Vollkornbrot | Cottage Loaf | Borodinsky | Fry Bread

[breads-3 #3] Name a flatbread.
uncommon: Pupusa | Roti Canai | Puri | Gordita | Knackebrod | Kulcha | Uttapam | Fougasse | Puran Poli | Oatcake | Piadina | Markook | Bhatura | Schiacciata | Sheermal | Malawach | Bhakri | Pane Carasau | Thepla | Sangak | Rumali Roti | Dosa | Matzo
rare: Bakarkhani | Luchi | Lahoh | Taftan | Bazlama | Scallion Pancake | Pathiri | Bannock | Khubz | Pide | Barbari | Missi Roti | Tandoori Roti | Makki di Roti | Bajra Roti | Jowar Roti

[breads-3 #4] Name a French, Italian, German, Austrian, British or Irish bread.
uncommon: English Muffin | Soda Bread | Hot Cross Bun | Kaiser Roll | Bara Brith | Teacake | Bap | Fougasse | Oatcake | Piadina | Grissini | Malt Loaf | Schiacciata | Boule
rare: Schwarzbrot | Pandoro | Pane Carasau | Zopf | Michetta | Ficelle | Bannock | Batard | Brotchen | Bloomer | Colomba | Pagnotta | Pain de Campagne | Pain de Mie | Vollkornbrot | Chelsea Bun | Cottage Loaf

[breads-3 #5] Name an Indian, Middle Eastern or Turkish bread.
uncommon: Kulcha | Uttapam | Ka'ak | Puran Poli | Markook | Bhatura | Sheermal | Bhakri | Thepla | Sangak | Rumali Roti | Bakarkhani | Luchi | Taftan | Dosa | Pav
rare: Bazlama | Pathiri | Khubz | Pide | Barbari | Missi Roti | Tandoori Roti | Makki di Roti | Bajra Roti | Jowar Roti
`;
export default tiers;
