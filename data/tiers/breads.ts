// Answer tiers for the scored prompts (see data/puzzles/build.ts). Drafted from Wikipedia page
// views by scripts/tiers.ts, then edited by hand. Answers not listed are obvious.
const tiers = `
[breads-1 #1] Name a kind of bread.
uncommon: Soda Bread | Biscuit | Banana Bread | Manakish | Pao de Queijo | Mantou | Concha | Hot Cross Bun | Brotchen | Kaiser Roll | Sopaipilla | Appam | Lefse | Bialy | Dinner Roll | Roti Canai | Melon Pan | Simit | Puri | Milk Bread | Gordita | Bara Brith | Teacake | Knackebrod | Kulcha | Uttapam | Parker House Roll | Ka'ak | Bolillo | Bap | Fougasse | Anpan | White Bread | Puran Poli | Oatcake | Wholemeal Bread | Piadina | Markook | Grissini | Bhatura | Malt Loaf | Rugbrod | Schiacciata | Sheermal | Boule | Malawach | Bao | Bhakri | Pane Carasau | Thepla
rare: Sangak | Rumali Roti | Bakarkhani | Chipa | Luchi | Lahoh | Taftan | Zopf | Michetta | Multigrain Bread | Bazlama | Ficelle | Scallion Pancake | Pathiri | Dosa | Damper | Bannock | Batard | Pide | Matzo | Bloomer | Babka | Pav | Barbari | Colomba | Telera | Pagnotta | Missi Roti | Tandoori Roti | Makki di Roti | Bajra Roti | Jowar Roti | Pain de Campagne | Pain de Mie | Vollkornbrot | Chelsea Bun | Cottage Loaf | Pan Dulce | Rosca de Reyes | Rye Bread | Borodinsky | Fry Bread | Burger Bun | Hot Dog Bun

[breads-1 #2] Name a flatbread.
uncommon: Lefse | Roti Canai | Puri | Gordita | Knackebrod | Kulcha | Uttapam | Fougasse | Puran Poli | Oatcake | Piadina | Markook | Bhatura | Schiacciata | Sheermal | Malawach | Bhakri | Pane Carasau | Thepla | Sangak
rare: Rumali Roti | Bakarkhani | Luchi | Lahoh | Taftan | Bazlama | Scallion Pancake | Pathiri | Dosa | Bannock | Pide | Matzo | Barbari | Missi Roti | Tandoori Roti | Makki di Roti | Bajra Roti | Jowar Roti

[breads-1 #3] Name a bread that isn't Indian.
uncommon: Pandoro | Langos | Monkey Bread | Soda Bread | Biscuit | Banana Bread | Manakish | Pao de Queijo | Mantou | Concha | Hot Cross Bun | Brotchen | Kaiser Roll | Sopaipilla | Lefse | Bialy | Dinner Roll | Roti Canai | Melon Pan | Simit | Milk Bread | Gordita | Bara Brith | Teacake | Knackebrod | Parker House Roll | Ka'ak | Bolillo | Bap | Fougasse | Anpan | White Bread | Oatcake | Wholemeal Bread | Piadina | Markook | Grissini | Malt Loaf | Rugbrod | Schiacciata | Boule
rare: Malawach | Bao | Pane Carasau | Sangak | Chipa | Lahoh | Taftan | Zopf | Michetta | Multigrain Bread | Bazlama | Ficelle | Scallion Pancake | Damper | Bannock | Batard | Pide | Matzo | Bloomer | Babka | Barbari | Colomba | Telera | Pagnotta | Pain de Campagne | Pain de Mie | Vollkornbrot | Chelsea Bun | Cottage Loaf | Pan Dulce | Rosca de Reyes | Rye Bread | Borodinsky | Fry Bread | Burger Bun | Hot Dog Bun

[breads-1 #4] Name an Indian, Middle Eastern or Turkish bread.
uncommon: Puri | Kulcha | Uttapam | Ka'ak | Puran Poli | Markook | Bhatura | Sheermal | Bhakri | Thepla | Sangak | Rumali Roti | Bakarkhani | Luchi
rare: Taftan | Bazlama | Pathiri | Dosa | Pide | Pav | Barbari | Missi Roti | Tandoori Roti | Makki di Roti | Bajra Roti | Jowar Roti

[breads-1 #5] Name a bread that isn't a flatbread.
uncommon: Langos | Monkey Bread | Soda Bread | Biscuit | Banana Bread | Pao de Queijo | Mantou | Concha | Hot Cross Bun | Brotchen | Kaiser Roll | Sopaipilla | Bialy | Dinner Roll | Melon Pan | Simit | Milk Bread | Bara Brith | Teacake | Parker House Roll | Ka'ak | Bolillo | Bap | Anpan | White Bread | Wholemeal Bread | Grissini | Malt Loaf | Rugbrod | Boule
rare: Bao | Chipa | Zopf | Michetta | Multigrain Bread | Ficelle | Damper | Batard | Bloomer | Babka | Pav | Colomba | Telera | Pagnotta | Pain de Campagne | Pain de Mie | Vollkornbrot | Chelsea Bun | Cottage Loaf | Pan Dulce | Rosca de Reyes | Rye Bread | Borodinsky | Fry Bread | Burger Bun | Hot Dog Bun

[breads-2 #1] Name a kind of bread.
uncommon: Soda Bread | Biscuit | Banana Bread | Manakish | Pao de Queijo | Mantou | Concha | Hot Cross Bun | Brotchen | Kaiser Roll | Sopaipilla | Appam | Lefse | Bialy | Dinner Roll | Roti Canai | Melon Pan | Simit | Puri | Milk Bread | Gordita | Bara Brith | Teacake | Knackebrod | Kulcha | Uttapam | Parker House Roll | Ka'ak | Bolillo | Bap | Fougasse | Anpan | White Bread | Puran Poli | Oatcake | Wholemeal Bread | Piadina | Markook | Grissini | Bhatura | Malt Loaf | Rugbrod | Schiacciata | Sheermal | Boule | Malawach | Bao | Bhakri | Pane Carasau | Thepla
rare: Sangak | Rumali Roti | Bakarkhani | Chipa | Luchi | Lahoh | Taftan | Zopf | Michetta | Multigrain Bread | Bazlama | Ficelle | Scallion Pancake | Pathiri | Dosa | Damper | Bannock | Batard | Pide | Matzo | Bloomer | Babka | Pav | Barbari | Colomba | Telera | Pagnotta | Missi Roti | Tandoori Roti | Makki di Roti | Bajra Roti | Jowar Roti | Pain de Campagne | Pain de Mie | Vollkornbrot | Chelsea Bun | Cottage Loaf | Pan Dulce | Rosca de Reyes | Rye Bread | Borodinsky | Fry Bread | Burger Bun | Hot Dog Bun

[breads-2 #2] Name a bread that isn't a flatbread.
uncommon: Langos | Monkey Bread | Soda Bread | Biscuit | Banana Bread | Pao de Queijo | Mantou | Concha | Hot Cross Bun | Brotchen | Kaiser Roll | Sopaipilla | Bialy | Dinner Roll | Melon Pan | Simit | Milk Bread | Bara Brith | Teacake | Parker House Roll | Ka'ak | Bolillo | Bap | Anpan | White Bread | Wholemeal Bread | Grissini | Malt Loaf | Rugbrod | Boule
rare: Bao | Chipa | Zopf | Michetta | Multigrain Bread | Ficelle | Damper | Batard | Bloomer | Babka | Pav | Colomba | Telera | Pagnotta | Pain de Campagne | Pain de Mie | Vollkornbrot | Chelsea Bun | Cottage Loaf | Pan Dulce | Rosca de Reyes | Rye Bread | Borodinsky | Fry Bread | Burger Bun | Hot Dog Bun

[breads-2 #3] Name a sweet or enriched bread, or a roll or bun.
uncommon: Biscuit | Banana Bread | Pao de Queijo | Mantou | Concha | Hot Cross Bun | Brotchen | Kaiser Roll | Bialy | Dinner Roll | Melon Pan | Simit | Milk Bread | Bara Brith | Teacake | Parker House Roll | Bolillo | Bap
rare: Anpan | Puran Poli | Malt Loaf | Sheermal | Bao | Zopf | Michetta | Babka | Pav | Colomba | Telera | Chelsea Bun | Pan Dulce | Rosca de Reyes | Burger Bun | Hot Dog Bun

[breads-2 #4] Name a French, Italian, German, Austrian, British or Irish bread.
uncommon: English Muffin | Schwarzbrot | Pandoro | Soda Bread | Hot Cross Bun | Brotchen | Kaiser Roll | Bara Brith | Teacake | Bap | Fougasse | Oatcake | Piadina | Grissini | Malt Loaf | Schiacciata
rare: Boule | Pane Carasau | Zopf | Michetta | Ficelle | Bannock | Batard | Bloomer | Colomba | Pagnotta | Pain de Campagne | Pain de Mie | Vollkornbrot | Chelsea Bun | Cottage Loaf

[breads-2 #5] Name a bread that isn't sweet or enriched.
uncommon: Manakish | Pao de Queijo | Mantou | Brotchen | Kaiser Roll | Sopaipilla | Appam | Lefse | Bialy | Dinner Roll | Roti Canai | Simit | Puri | Gordita | Knackebrod | Kulcha | Uttapam | Parker House Roll | Ka'ak | Bolillo | Bap | Fougasse | White Bread | Oatcake | Wholemeal Bread | Piadina | Markook | Grissini | Bhatura | Rugbrod | Schiacciata | Boule | Malawach | Bao | Bhakri | Pane Carasau | Thepla | Sangak | Rumali Roti | Bakarkhani
rare: Chipa | Luchi | Lahoh | Taftan | Michetta | Multigrain Bread | Bazlama | Ficelle | Scallion Pancake | Pathiri | Dosa | Damper | Bannock | Batard | Pide | Matzo | Bloomer | Pav | Barbari | Telera | Pagnotta | Missi Roti | Tandoori Roti | Makki di Roti | Bajra Roti | Jowar Roti | Pain de Campagne | Pain de Mie | Vollkornbrot | Cottage Loaf | Rye Bread | Borodinsky | Fry Bread | Burger Bun | Hot Dog Bun

[breads-3 #1] Name a kind of bread.
uncommon: Soda Bread | Biscuit | Banana Bread | Manakish | Pao de Queijo | Mantou | Concha | Hot Cross Bun | Brotchen | Kaiser Roll | Sopaipilla | Appam | Lefse | Bialy | Dinner Roll | Roti Canai | Melon Pan | Simit | Puri | Milk Bread | Gordita | Bara Brith | Teacake | Knackebrod | Kulcha | Uttapam | Parker House Roll | Ka'ak | Bolillo | Bap | Fougasse | Anpan | White Bread | Puran Poli | Oatcake | Wholemeal Bread | Piadina | Markook | Grissini | Bhatura | Malt Loaf | Rugbrod | Schiacciata | Sheermal | Boule | Malawach | Bao | Bhakri | Pane Carasau | Thepla
rare: Sangak | Rumali Roti | Bakarkhani | Chipa | Luchi | Lahoh | Taftan | Zopf | Michetta | Multigrain Bread | Bazlama | Ficelle | Scallion Pancake | Pathiri | Dosa | Damper | Bannock | Batard | Pide | Matzo | Bloomer | Babka | Pav | Barbari | Colomba | Telera | Pagnotta | Missi Roti | Tandoori Roti | Makki di Roti | Bajra Roti | Jowar Roti | Pain de Campagne | Pain de Mie | Vollkornbrot | Chelsea Bun | Cottage Loaf | Pan Dulce | Rosca de Reyes | Rye Bread | Borodinsky | Fry Bread | Burger Bun | Hot Dog Bun

[breads-3 #2] Name a bread that isn't sweet or enriched.
uncommon: Manakish | Pao de Queijo | Mantou | Brotchen | Kaiser Roll | Sopaipilla | Appam | Lefse | Bialy | Dinner Roll | Roti Canai | Simit | Puri | Gordita | Knackebrod | Kulcha | Uttapam | Parker House Roll | Ka'ak | Bolillo | Bap | Fougasse | White Bread | Oatcake | Wholemeal Bread | Piadina | Markook | Grissini | Bhatura | Rugbrod | Schiacciata | Boule | Malawach | Bao | Bhakri | Pane Carasau | Thepla | Sangak | Rumali Roti | Bakarkhani
rare: Chipa | Luchi | Lahoh | Taftan | Michetta | Multigrain Bread | Bazlama | Ficelle | Scallion Pancake | Pathiri | Dosa | Damper | Bannock | Batard | Pide | Matzo | Bloomer | Pav | Barbari | Telera | Pagnotta | Missi Roti | Tandoori Roti | Makki di Roti | Bajra Roti | Jowar Roti | Pain de Campagne | Pain de Mie | Vollkornbrot | Cottage Loaf | Rye Bread | Borodinsky | Fry Bread | Burger Bun | Hot Dog Bun

[breads-3 #3] Name a flatbread.
uncommon: Lefse | Roti Canai | Puri | Gordita | Knackebrod | Kulcha | Uttapam | Fougasse | Puran Poli | Oatcake | Piadina | Markook | Bhatura | Schiacciata | Sheermal | Malawach | Bhakri | Pane Carasau | Thepla | Sangak
rare: Rumali Roti | Bakarkhani | Luchi | Lahoh | Taftan | Bazlama | Scallion Pancake | Pathiri | Dosa | Bannock | Pide | Matzo | Barbari | Missi Roti | Tandoori Roti | Makki di Roti | Bajra Roti | Jowar Roti

[breads-3 #4] Name a French, Italian, German, Austrian, British or Irish bread.
uncommon: English Muffin | Schwarzbrot | Pandoro | Soda Bread | Hot Cross Bun | Brotchen | Kaiser Roll | Bara Brith | Teacake | Bap | Fougasse | Oatcake | Piadina | Grissini | Malt Loaf | Schiacciata
rare: Boule | Pane Carasau | Zopf | Michetta | Ficelle | Bannock | Batard | Bloomer | Colomba | Pagnotta | Pain de Campagne | Pain de Mie | Vollkornbrot | Chelsea Bun | Cottage Loaf

[breads-3 #5] Name an Indian, Middle Eastern or Turkish bread.
uncommon: Puri | Kulcha | Uttapam | Ka'ak | Puran Poli | Markook | Bhatura | Sheermal | Bhakri | Thepla | Sangak | Rumali Roti | Bakarkhani | Luchi
rare: Taftan | Bazlama | Pathiri | Dosa | Pide | Pav | Barbari | Missi Roti | Tandoori Roti | Makki di Roti | Bajra Roti | Jowar Roti
`;
export default tiers;
