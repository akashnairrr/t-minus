// Answer tiers for the scored prompts (see data/puzzles/build.ts). Drafted from Wikipedia page
// views by scripts/tiers.ts, then edited by hand. Answers not listed are obvious.
const tiers = `
[vegetables-1 #1] Name a vegetable.
uncommon: Fennel | Gherkin | Garlic | Beetroot | Carrot | Kohlrabi | Zucchini | Bell Pepper | Kale | Horseradish | Rhubarb | Bottle Gourd | Collard Greens | Broad Bean | Leek | Pea | Jalapeno | Spring Onion | Mung Bean | Cabbage | Parsnip | Habanero | Cauliflower | Parsley Root | Swiss Chard | Radish | Sorrel | Asparagus | Lima Bean | Bitter Melon | Celeriac | Lettuce | Celery | Watercress | Arugula | Green Bean | Spinach | Luffa | Tomatillo | Chives | Daikon | Shallot | Endive | Fiddlehead | Navy Bean | Kidney Bean
rare: Cannellini Bean | Broccolini | Black-eyed Pea | Adzuki Bean | Iceberg Lettuce | Radicchio | Marrow | Pinto Bean | Jicama | Poblano | Spaghetti Squash | Burdock | Yacon | Red Cabbage | Napa Cabbage | Cardoon | Yellow Squash | Samphire | Pattypan Squash | Runner Bean | Elephant Garlic | Oca | Water Chestnut | Snow Pea | Black Bean | Ulluco | Salsify | Purslane | Wild Garlic | Romanesco | Lamb's Lettuce | Bamboo Shoots | Romaine | Red Onion | Pearl Onion | Mustard Greens | Savoy Cabbage | Acorn Squash | Sugar Snap Pea | Bean Sprouts

[vegetables-1 #2] Name a vegetable that grows above ground.
uncommon: Kohlrabi | Zucchini | Bell Pepper | Kale | Rhubarb | Bottle Gourd | Collard Greens | Broad Bean | Pea | Jalapeno | Mung Bean | Cabbage | Habanero | Cauliflower | Swiss Chard | Sorrel | Asparagus | Lima Bean | Bitter Melon | Lettuce | Celery | Watercress | Arugula | Green Bean | Spinach | Luffa | Tomatillo | Endive | Fiddlehead | Navy Bean | Kidney Bean | Cannellini Bean
rare: Broccolini | Black-eyed Pea | Adzuki Bean | Iceberg Lettuce | Radicchio | Marrow | Pinto Bean | Poblano | Spaghetti Squash | Red Cabbage | Napa Cabbage | Cardoon | Yellow Squash | Samphire | Pattypan Squash | Runner Bean | Snow Pea | Black Bean | Purslane | Romanesco | Lamb's Lettuce | Bamboo Shoots | Romaine | Mustard Greens | Savoy Cabbage | Acorn Squash | Sugar Snap Pea | Bean Sprouts

[vegetables-1 #3] Name a vegetable that grows underground.
uncommon: Turnip | Lotus Root | Garlic | Beetroot | Carrot | Horseradish | Leek | Spring Onion | Parsnip | Parsley Root | Radish | Celeriac | Chives | Daikon
rare: Shallot | Jicama | Burdock | Yacon | Elephant Garlic | Oca | Water Chestnut | Ulluco | Salsify | Wild Garlic | Red Onion | Pearl Onion

[vegetables-1 #4] Name a vegetable that originally comes from the Americas.
uncommon: Chili Pepper | Butternut Squash | Zucchini | Bell Pepper | Jalapeno | Habanero | Lima Bean | Green Bean | Tomatillo | Navy Bean | Kidney Bean | Cannellini Bean | Marrow
rare: Pinto Bean | Jicama | Poblano | Spaghetti Squash | Yacon | Yellow Squash | Pattypan Squash | Runner Bean | Oca | Black Bean | Ulluco | Acorn Squash

[vegetables-1 #5] Name an allium (onion family) or a brassica (cabbage family).
uncommon: Kohlrabi | Kale | Horseradish | Collard Greens | Leek | Spring Onion | Cabbage | Cauliflower | Radish | Watercress | Arugula | Chives | Daikon
rare: Shallot | Broccolini | Red Cabbage | Napa Cabbage | Elephant Garlic | Wild Garlic | Romanesco | Red Onion | Pearl Onion | Mustard Greens | Savoy Cabbage

[vegetables-2 #1] Name a vegetable.
uncommon: Fennel | Gherkin | Garlic | Beetroot | Carrot | Kohlrabi | Zucchini | Bell Pepper | Kale | Horseradish | Rhubarb | Bottle Gourd | Collard Greens | Broad Bean | Leek | Pea | Jalapeno | Spring Onion | Mung Bean | Cabbage | Parsnip | Habanero | Cauliflower | Parsley Root | Swiss Chard | Radish | Sorrel | Asparagus | Lima Bean | Bitter Melon | Celeriac | Lettuce | Celery | Watercress | Arugula | Green Bean | Spinach | Luffa | Tomatillo | Chives | Daikon | Shallot | Endive | Fiddlehead | Navy Bean | Kidney Bean
rare: Cannellini Bean | Broccolini | Black-eyed Pea | Adzuki Bean | Iceberg Lettuce | Radicchio | Marrow | Pinto Bean | Jicama | Poblano | Spaghetti Squash | Burdock | Yacon | Red Cabbage | Napa Cabbage | Cardoon | Yellow Squash | Samphire | Pattypan Squash | Runner Bean | Elephant Garlic | Oca | Water Chestnut | Snow Pea | Black Bean | Ulluco | Salsify | Purslane | Wild Garlic | Romanesco | Lamb's Lettuce | Bamboo Shoots | Romaine | Red Onion | Pearl Onion | Mustard Greens | Savoy Cabbage | Acorn Squash | Sugar Snap Pea | Bean Sprouts

[vegetables-2 #2] Name a vegetable that doesn't originally come from the Americas.
uncommon: Garlic | Beetroot | Carrot | Kohlrabi | Kale | Horseradish | Rhubarb | Bottle Gourd | Collard Greens | Broad Bean | Leek | Pea | Spring Onion | Mung Bean | Cabbage | Parsnip | Cauliflower | Parsley Root | Swiss Chard | Radish | Sorrel | Asparagus | Bitter Melon | Celeriac | Lettuce | Celery | Watercress | Arugula | Spinach | Luffa | Chives | Daikon | Shallot
rare: Endive | Fiddlehead | Broccolini | Black-eyed Pea | Adzuki Bean | Iceberg Lettuce | Radicchio | Burdock | Red Cabbage | Napa Cabbage | Cardoon | Samphire | Elephant Garlic | Water Chestnut | Snow Pea | Salsify | Purslane | Wild Garlic | Romanesco | Lamb's Lettuce | Bamboo Shoots | Romaine | Red Onion | Pearl Onion | Mustard Greens | Savoy Cabbage | Sugar Snap Pea | Bean Sprouts

[vegetables-2 #3] Name a vegetable that is botanically a fruit, or a legume.
uncommon: Cucumber | Butternut Squash | Gherkin | Zucchini | Bell Pepper | Bottle Gourd | Broad Bean | Pea | Jalapeno | Mung Bean | Habanero | Lima Bean | Bitter Melon | Green Bean | Luffa | Tomatillo | Navy Bean
rare: Kidney Bean | Cannellini Bean | Black-eyed Pea | Adzuki Bean | Marrow | Pinto Bean | Poblano | Spaghetti Squash | Yellow Squash | Pattypan Squash | Runner Bean | Snow Pea | Black Bean | Acorn Squash | Sugar Snap Pea

[vegetables-2 #4] Name a brassica (cabbage family) or a leafy green.
uncommon: Horseradish | Collard Greens | Cabbage | Cauliflower | Swiss Chard | Radish | Sorrel | Lettuce | Watercress | Arugula | Spinach | Daikon | Endive
rare: Broccolini | Iceberg Lettuce | Radicchio | Red Cabbage | Napa Cabbage | Purslane | Romanesco | Lamb's Lettuce | Romaine | Mustard Greens | Savoy Cabbage

[vegetables-2 #5] Name a vegetable that grows above ground and isn't botanically a fruit.
uncommon: Pea | Mung Bean | Cabbage | Cauliflower | Swiss Chard | Sorrel | Asparagus | Lima Bean | Lettuce | Celery | Watercress | Arugula | Green Bean | Spinach | Endive | Fiddlehead | Navy Bean | Kidney Bean | Cannellini Bean | Broccolini | Black-eyed Pea | Adzuki Bean
rare: Iceberg Lettuce | Radicchio | Pinto Bean | Red Cabbage | Napa Cabbage | Cardoon | Samphire | Runner Bean | Snow Pea | Black Bean | Purslane | Romanesco | Lamb's Lettuce | Bamboo Shoots | Romaine | Mustard Greens | Savoy Cabbage | Sugar Snap Pea | Bean Sprouts

[vegetables-3 #1] Name a vegetable.
uncommon: Fennel | Gherkin | Garlic | Beetroot | Carrot | Kohlrabi | Zucchini | Bell Pepper | Kale | Horseradish | Rhubarb | Bottle Gourd | Collard Greens | Broad Bean | Leek | Pea | Jalapeno | Spring Onion | Mung Bean | Cabbage | Parsnip | Habanero | Cauliflower | Parsley Root | Swiss Chard | Radish | Sorrel | Asparagus | Lima Bean | Bitter Melon | Celeriac | Lettuce | Celery | Watercress | Arugula | Green Bean | Spinach | Luffa | Tomatillo | Chives | Daikon | Shallot | Endive | Fiddlehead | Navy Bean | Kidney Bean
rare: Cannellini Bean | Broccolini | Black-eyed Pea | Adzuki Bean | Iceberg Lettuce | Radicchio | Marrow | Pinto Bean | Jicama | Poblano | Spaghetti Squash | Burdock | Yacon | Red Cabbage | Napa Cabbage | Cardoon | Yellow Squash | Samphire | Pattypan Squash | Runner Bean | Elephant Garlic | Oca | Water Chestnut | Snow Pea | Black Bean | Ulluco | Salsify | Purslane | Wild Garlic | Romanesco | Lamb's Lettuce | Bamboo Shoots | Romaine | Red Onion | Pearl Onion | Mustard Greens | Savoy Cabbage | Acorn Squash | Sugar Snap Pea | Bean Sprouts

[vegetables-3 #2] Name a vegetable that isn't botanically a fruit.
uncommon: Kohlrabi | Kale | Horseradish | Rhubarb | Collard Greens | Broad Bean | Leek | Pea | Spring Onion | Mung Bean | Cabbage | Parsnip | Cauliflower | Parsley Root | Swiss Chard | Radish | Sorrel | Asparagus | Lima Bean | Celeriac | Lettuce | Celery | Watercress | Arugula | Green Bean | Spinach | Chives | Daikon | Shallot | Endive | Fiddlehead | Navy Bean | Kidney Bean | Cannellini Bean | Broccolini | Black-eyed Pea
rare: Adzuki Bean | Iceberg Lettuce | Radicchio | Pinto Bean | Jicama | Burdock | Yacon | Red Cabbage | Napa Cabbage | Cardoon | Samphire | Runner Bean | Elephant Garlic | Oca | Water Chestnut | Snow Pea | Black Bean | Ulluco | Salsify | Purslane | Wild Garlic | Romanesco | Lamb's Lettuce | Bamboo Shoots | Romaine | Red Onion | Pearl Onion | Mustard Greens | Savoy Cabbage | Sugar Snap Pea | Bean Sprouts

[vegetables-3 #3] Name a legume or a vegetable in the gourd family.
uncommon: Zucchini | Bottle Gourd | Broad Bean | Pea | Mung Bean | Lima Bean | Bitter Melon | Green Bean | Luffa | Navy Bean | Kidney Bean | Cannellini Bean | Black-eyed Pea
rare: Adzuki Bean | Marrow | Pinto Bean | Spaghetti Squash | Yellow Squash | Pattypan Squash | Runner Bean | Snow Pea | Black Bean | Acorn Squash | Sugar Snap Pea

[vegetables-3 #4] Name a vegetable that grows underground.
uncommon: Turnip | Lotus Root | Garlic | Beetroot | Carrot | Horseradish | Leek | Spring Onion | Parsnip | Parsley Root | Radish | Celeriac | Chives | Daikon
rare: Shallot | Jicama | Burdock | Yacon | Elephant Garlic | Oca | Water Chestnut | Ulluco | Salsify | Wild Garlic | Red Onion | Pearl Onion

[vegetables-3 #5] Name a vegetable that doesn't originally come from the Americas.
uncommon: Garlic | Beetroot | Carrot | Kohlrabi | Kale | Horseradish | Rhubarb | Bottle Gourd | Collard Greens | Broad Bean | Leek | Pea | Spring Onion | Mung Bean | Cabbage | Parsnip | Cauliflower | Parsley Root | Swiss Chard | Radish | Sorrel | Asparagus | Bitter Melon | Celeriac | Lettuce | Celery | Watercress | Arugula | Spinach | Luffa | Chives | Daikon | Shallot
rare: Endive | Fiddlehead | Broccolini | Black-eyed Pea | Adzuki Bean | Iceberg Lettuce | Radicchio | Burdock | Red Cabbage | Napa Cabbage | Cardoon | Samphire | Elephant Garlic | Water Chestnut | Snow Pea | Salsify | Purslane | Wild Garlic | Romanesco | Lamb's Lettuce | Bamboo Shoots | Romaine | Red Onion | Pearl Onion | Mustard Greens | Savoy Cabbage | Sugar Snap Pea | Bean Sprouts
`;
export default tiers;
