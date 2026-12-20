// Answer tiers for the scored prompts (see data/puzzles/build.ts). Drafted from Wikipedia page
// views by scripts/tiers.ts, then edited by hand. Answers not listed are obvious.
const tiers = `
[vegetables-1 #1] Name a vegetable.
uncommon: Taro | Rutabaga | Wasabi | Fennel | Gherkin | Garlic | Beetroot | Carrot | Kohlrabi | Zucchini | Bell Pepper | Kale | Horseradish | Rhubarb | Bottle Gourd | Collard Greens | Broad Bean | Leek | Pea | Jalapeno | Spring Onion | Mung Bean | Cabbage | Parsnip | Habanero | Cauliflower | Parsley Root | Swiss Chard | Radish | Sorrel | Asparagus | Lima Bean | Bitter Melon | Celeriac | Lettuce | Celery | Watercress | Arugula | Green Bean | Spinach | Luffa | Tomatillo | Chives | Daikon | Shallot | Endive | Fiddlehead | Navy Bean | Kidney Bean | Red Cabbage | Snow Pea | Black Bean | Romaine
rare: Chayote | Jerusalem Artichoke | Lotus Root | Broccolini | Black-eyed Pea | Adzuki Bean | Radicchio | Marrow | Pinto Bean | Jicama | Poblano | Spaghetti Squash | Burdock | Yacon | Napa Cabbage | Cardoon | Yellow Squash | Samphire | Pattypan Squash | Runner Bean | Elephant Garlic | Oca | Water Chestnut | Ulluco | Salsify | Purslane | Cannellini Bean | Wild Garlic | Romanesco | Lamb's Lettuce | Bamboo Shoots | Pearl Onion | Mustard Greens | Savoy Cabbage | Acorn Squash | Sugar Snap Pea | Bean Sprouts

[vegetables-1 #2] Name a vegetable that grows above ground.
uncommon: Kohlrabi | Zucchini | Bell Pepper | Kale | Rhubarb | Bottle Gourd | Collard Greens | Broad Bean | Pea | Jalapeno | Mung Bean | Cabbage | Habanero | Cauliflower | Swiss Chard | Sorrel | Asparagus | Lima Bean | Bitter Melon | Lettuce | Celery | Watercress | Arugula | Green Bean | Spinach | Luffa | Tomatillo | Endive | Fiddlehead | Navy Bean | Kidney Bean | Broccolini | Red Cabbage | Snow Pea | Black Bean | Romaine
rare: Chayote | Black-eyed Pea | Adzuki Bean | Radicchio | Marrow | Pinto Bean | Poblano | Spaghetti Squash | Napa Cabbage | Cardoon | Yellow Squash | Samphire | Pattypan Squash | Runner Bean | Purslane | Cannellini Bean | Romanesco | Lamb's Lettuce | Bamboo Shoots | Mustard Greens | Savoy Cabbage | Acorn Squash | Sugar Snap Pea | Bean Sprouts

[vegetables-1 #3] Name a vegetable that grows underground.
uncommon: Taro | Rutabaga | Wasabi | Turnip | Garlic | Beetroot | Carrot | Horseradish | Leek | Spring Onion | Parsnip | Parsley Root | Radish | Celeriac | Chives | Daikon
rare: Jerusalem Artichoke | Lotus Root | Shallot | Jicama | Burdock | Yacon | Elephant Garlic | Oca | Water Chestnut | Ulluco | Salsify | Wild Garlic | Pearl Onion

[vegetables-1 #4] Name a vegetable that originally comes from the Americas.
uncommon: Chili Pepper | Butternut Squash | Zucchini | Bell Pepper | Jalapeno | Habanero | Lima Bean | Green Bean | Tomatillo | Navy Bean | Kidney Bean | Marrow | Pinto Bean | Black Bean
rare: Chayote | Jerusalem Artichoke | Jicama | Poblano | Spaghetti Squash | Yacon | Yellow Squash | Pattypan Squash | Runner Bean | Oca | Ulluco | Cannellini Bean | Acorn Squash

[vegetables-1 #5] Name a vegetable from the onion and garlic group, or the cabbage group (like broccoli or kale).
uncommon: Rutabaga | Wasabi | Kohlrabi | Kale | Horseradish | Collard Greens | Leek | Spring Onion | Cabbage | Cauliflower | Radish | Watercress | Arugula | Chives | Daikon | Red Cabbage
rare: Shallot | Broccolini | Napa Cabbage | Elephant Garlic | Wild Garlic | Romanesco | Pearl Onion | Mustard Greens | Savoy Cabbage

[vegetables-2 #1] Name a vegetable.
uncommon: Taro | Rutabaga | Wasabi | Fennel | Gherkin | Garlic | Beetroot | Carrot | Kohlrabi | Zucchini | Bell Pepper | Kale | Horseradish | Rhubarb | Bottle Gourd | Collard Greens | Broad Bean | Leek | Pea | Jalapeno | Spring Onion | Mung Bean | Cabbage | Parsnip | Habanero | Cauliflower | Parsley Root | Swiss Chard | Radish | Sorrel | Asparagus | Lima Bean | Bitter Melon | Celeriac | Lettuce | Celery | Watercress | Arugula | Green Bean | Spinach | Luffa | Tomatillo | Chives | Daikon | Shallot | Endive | Fiddlehead | Navy Bean | Kidney Bean | Red Cabbage | Snow Pea | Black Bean | Romaine
rare: Chayote | Jerusalem Artichoke | Lotus Root | Broccolini | Black-eyed Pea | Adzuki Bean | Radicchio | Marrow | Pinto Bean | Jicama | Poblano | Spaghetti Squash | Burdock | Yacon | Napa Cabbage | Cardoon | Yellow Squash | Samphire | Pattypan Squash | Runner Bean | Elephant Garlic | Oca | Water Chestnut | Ulluco | Salsify | Purslane | Cannellini Bean | Wild Garlic | Romanesco | Lamb's Lettuce | Bamboo Shoots | Pearl Onion | Mustard Greens | Savoy Cabbage | Acorn Squash | Sugar Snap Pea | Bean Sprouts

[vegetables-2 #2] Name a vegetable that doesn't originally come from the Americas.
uncommon: Taro | Rutabaga | Wasabi | Garlic | Beetroot | Carrot | Kohlrabi | Kale | Horseradish | Rhubarb | Bottle Gourd | Collard Greens | Broad Bean | Leek | Pea | Spring Onion | Mung Bean | Cabbage | Parsnip | Cauliflower | Parsley Root | Swiss Chard | Radish | Sorrel | Asparagus | Bitter Melon | Celeriac | Lettuce | Celery | Watercress | Arugula | Spinach | Luffa | Chives | Daikon | Shallot | Red Cabbage | Snow Pea | Romaine
rare: Lotus Root | Endive | Fiddlehead | Broccolini | Black-eyed Pea | Adzuki Bean | Radicchio | Burdock | Napa Cabbage | Cardoon | Samphire | Elephant Garlic | Water Chestnut | Salsify | Purslane | Wild Garlic | Romanesco | Lamb's Lettuce | Bamboo Shoots | Pearl Onion | Mustard Greens | Savoy Cabbage | Sugar Snap Pea | Bean Sprouts

[vegetables-2 #3] Name a vegetable that is botanically a fruit, or a legume.
uncommon: Cucumber | Butternut Squash | Gherkin | Zucchini | Bell Pepper | Bottle Gourd | Broad Bean | Pea | Jalapeno | Mung Bean | Habanero | Lima Bean | Bitter Melon | Green Bean | Luffa | Tomatillo | Navy Bean | Snow Pea | Black Bean
rare: Chayote | Kidney Bean | Black-eyed Pea | Adzuki Bean | Marrow | Pinto Bean | Poblano | Spaghetti Squash | Yellow Squash | Pattypan Squash | Runner Bean | Cannellini Bean | Acorn Squash | Sugar Snap Pea

[vegetables-2 #4] Name a cabbage relative (like broccoli or kale) or a leafy green.
uncommon: Rutabaga | Wasabi | Horseradish | Collard Greens | Cabbage | Cauliflower | Swiss Chard | Radish | Sorrel | Lettuce | Watercress | Arugula | Spinach | Daikon | Endive | Red Cabbage | Romaine
rare: Broccolini | Radicchio | Napa Cabbage | Purslane | Romanesco | Lamb's Lettuce | Mustard Greens | Savoy Cabbage

[vegetables-2 #5] Name a vegetable that grows above ground and isn't botanically a fruit.
uncommon: Pea | Mung Bean | Cabbage | Cauliflower | Swiss Chard | Sorrel | Asparagus | Lima Bean | Lettuce | Celery | Watercress | Arugula | Green Bean | Spinach | Endive | Fiddlehead | Navy Bean | Kidney Bean | Broccolini | Black-eyed Pea | Adzuki Bean | Red Cabbage | Snow Pea | Black Bean | Romaine
rare: Radicchio | Pinto Bean | Napa Cabbage | Cardoon | Samphire | Runner Bean | Purslane | Cannellini Bean | Romanesco | Lamb's Lettuce | Bamboo Shoots | Mustard Greens | Savoy Cabbage | Sugar Snap Pea | Bean Sprouts

[vegetables-3 #1] Name a vegetable.
uncommon: Taro | Rutabaga | Wasabi | Fennel | Gherkin | Garlic | Beetroot | Carrot | Kohlrabi | Zucchini | Bell Pepper | Kale | Horseradish | Rhubarb | Bottle Gourd | Collard Greens | Broad Bean | Leek | Pea | Jalapeno | Spring Onion | Mung Bean | Cabbage | Parsnip | Habanero | Cauliflower | Parsley Root | Swiss Chard | Radish | Sorrel | Asparagus | Lima Bean | Bitter Melon | Celeriac | Lettuce | Celery | Watercress | Arugula | Green Bean | Spinach | Luffa | Tomatillo | Chives | Daikon | Shallot | Endive | Fiddlehead | Navy Bean | Kidney Bean | Red Cabbage | Snow Pea | Black Bean | Romaine
rare: Chayote | Jerusalem Artichoke | Lotus Root | Broccolini | Black-eyed Pea | Adzuki Bean | Radicchio | Marrow | Pinto Bean | Jicama | Poblano | Spaghetti Squash | Burdock | Yacon | Napa Cabbage | Cardoon | Yellow Squash | Samphire | Pattypan Squash | Runner Bean | Elephant Garlic | Oca | Water Chestnut | Ulluco | Salsify | Purslane | Cannellini Bean | Wild Garlic | Romanesco | Lamb's Lettuce | Bamboo Shoots | Pearl Onion | Mustard Greens | Savoy Cabbage | Acorn Squash | Sugar Snap Pea | Bean Sprouts

[vegetables-3 #2] Name a vegetable that isn't botanically a fruit.
uncommon: Taro | Rutabaga | Wasabi | Kohlrabi | Kale | Horseradish | Rhubarb | Collard Greens | Broad Bean | Leek | Pea | Spring Onion | Mung Bean | Cabbage | Parsnip | Cauliflower | Parsley Root | Swiss Chard | Radish | Sorrel | Asparagus | Lima Bean | Celeriac | Lettuce | Celery | Watercress | Arugula | Green Bean | Spinach | Chives | Daikon | Shallot | Endive | Fiddlehead | Navy Bean | Kidney Bean | Broccolini | Black-eyed Pea | Adzuki Bean | Red Cabbage | Snow Pea | Black Bean | Romaine
rare: Jerusalem Artichoke | Lotus Root | Radicchio | Pinto Bean | Jicama | Burdock | Yacon | Napa Cabbage | Cardoon | Samphire | Runner Bean | Elephant Garlic | Oca | Water Chestnut | Ulluco | Salsify | Purslane | Cannellini Bean | Wild Garlic | Romanesco | Lamb's Lettuce | Bamboo Shoots | Pearl Onion | Mustard Greens | Savoy Cabbage | Sugar Snap Pea | Bean Sprouts

[vegetables-3 #3] Name a bean, pea or lentil, or a squash or gourd (cucumbers count).
uncommon: Zucchini | Bottle Gourd | Broad Bean | Pea | Mung Bean | Lima Bean | Bitter Melon | Green Bean | Luffa | Navy Bean | Kidney Bean | Black-eyed Pea | Adzuki Bean | Snow Pea | Black Bean
rare: Chayote | Marrow | Pinto Bean | Spaghetti Squash | Yellow Squash | Pattypan Squash | Runner Bean | Cannellini Bean | Acorn Squash | Sugar Snap Pea

[vegetables-3 #4] Name a vegetable that grows underground.
uncommon: Taro | Rutabaga | Wasabi | Turnip | Garlic | Beetroot | Carrot | Horseradish | Leek | Spring Onion | Parsnip | Parsley Root | Radish | Celeriac | Chives | Daikon
rare: Jerusalem Artichoke | Lotus Root | Shallot | Jicama | Burdock | Yacon | Elephant Garlic | Oca | Water Chestnut | Ulluco | Salsify | Wild Garlic | Pearl Onion

[vegetables-3 #5] Name a vegetable that doesn't originally come from the Americas.
uncommon: Taro | Rutabaga | Wasabi | Garlic | Beetroot | Carrot | Kohlrabi | Kale | Horseradish | Rhubarb | Bottle Gourd | Collard Greens | Broad Bean | Leek | Pea | Spring Onion | Mung Bean | Cabbage | Parsnip | Cauliflower | Parsley Root | Swiss Chard | Radish | Sorrel | Asparagus | Bitter Melon | Celeriac | Lettuce | Celery | Watercress | Arugula | Spinach | Luffa | Chives | Daikon | Shallot | Red Cabbage | Snow Pea | Romaine
rare: Lotus Root | Endive | Fiddlehead | Broccolini | Black-eyed Pea | Adzuki Bean | Radicchio | Burdock | Napa Cabbage | Cardoon | Samphire | Elephant Garlic | Water Chestnut | Salsify | Purslane | Wild Garlic | Romanesco | Lamb's Lettuce | Bamboo Shoots | Pearl Onion | Mustard Greens | Savoy Cabbage | Sugar Snap Pea | Bean Sprouts
`;
export default tiers;
