// Seed answers for the open prompts of theme-kitchen (see defineDay in data/puzzles/build.ts).
// Drafted offline by a model and pruned by hand; tiers on the scored prompts are model estimates.
const seeds = `
[#1] Name a food that is usually red.
Tomato
Strawberry
Cherry
Raspberry
Apple
Red Pepper | Red Bell Pepper
Chili Pepper
Watermelon
Ketchup
Beetroot
Pomegranate
Red Velvet Cake
Cranberry
Red Onion
Radish
Tomato Sauce
Salami
Pepperoni
Chorizo
Red Cabbage
Red Grape
Kidney Bean
Strawberry Jam
Cherry Tomato
Paprika
Hot Sauce
@ uncommon
Beef
Steak
Lobster
Raspberry Jam
Redcurrant
Blood Orange
Rhubarb
Swiss Chard
Radicchio
Lychee
Dragon Fruit
Plum
Candy Cane
Borscht
Gazpacho
Tomato Soup
Marinara
Harissa
Gochujang
Kimchi
Tandoori Chicken
Chicken Tikka
Adzuki Bean | Red Bean
Goji Berry | Wolfberry
Cranberry Sauce
Sour Cherry
Red Snapper
Crab
Thai Red Curry | Red Curry
Chili con Carne
Shakshuka
Pizza
Tomato Paste
Sun-dried Tomato
Habanero
Cayenne
Maraschino Cherry | Glace Cherry
Raspberry Sorbet
Chili Oil
Char Siu
Red Delicious
Sriracha
Strawberry Shortcake
Cherry Pie
Rambutan
Red Lentil
Tuna
Sambal
@ rare
Rogan Josh
Laal Maas
Red Rice
Red Quinoa
Rose Hip
Barberry
Lingonberry
Red Mullet
Crawfish
Bresaola
Sobrasada
Nduja
Piquillo Pepper
Bird's Eye Chili
Kashmiri Chili
Scotch Bonnet
Ghost Pepper | Bhut Jolokia
Sumac
Saffron
Annatto | Achiote
Watermelon Radish
Red Potato
Red Kuri Squash
Red Pesto
Romesco
Ajvar
Muhammara
Doubanjiang
Red Bean Paste
Sweet and Sour Sauce
Venison
Red Banana
Red Velvet Cupcake
Wine Gum
Beet Hummus
Tomato Chutney
Chamoy
Mapo Tofu
Pozole Rojo
Menudo
Tteokbokki
Pitanga | Surinam Cherry
Acerola | Barbados Cherry
Cornelian Cherry
Red Gooseberry
Cherry Jam
Raspberry Coulis | Coulis
Tomato Jam
Red Jelly
Red Licorice
@ uncommon
Salsa
Jollof Rice
Red Meat
Mince | Ground Beef | Minced Beef
Chili Flakes | Red Pepper Flakes
Chili Powder | Red Chili Powder
Toffee Apple | Candy Apple
Plum Tomato | Roma Tomato
Goulash
Strawberry Tart
Chili Sauce
@ rare
Red Leicester
Pico de Gallo
Pizza Sauce
Enchilada Sauce
Tomato Rice
Vindaloo
Salmon Roe | Ikura
Tobiko
King Crab
Beef Tartare | Steak Tartare
Carpaccio
Gochugaru
Aleppo Pepper | Pul Biber
Espelette Pepper
Strawberry Laces
Swedish Fish
Cinnamon Imperials | Red Hots
Red Kale
Lollo Rosso
Beefsteak Tomato
Menemen
Lecho
Chicken Paprikash | Paprikash
Kimchi Jjigae
Tom Yum
Pepper Jelly
Mole Colorado
Pomegranate Molasses
# Added by pnpm prewarm
obvious: Apple | Red Apple
obvious: Red Pepper
obvious: Chili Pepper | Red Chilli | Red Chili | Chillies | Lal Mirch
obvious: Beetroot | Beet | Red Beet | Beetroot Juice
obvious: Ketchup | Ketchup Sauce | Tomato Ketchup
uncommon: Red Sauce
uncommon: Pasta Sauce
uncommon: Raw Meat
uncommon: Prawn
uncommon: Shrimp
uncommon: Tuna Steak
uncommon: Jelly | Jell-O | Jello
uncommon: Strawberry Jelly
obvious: Red Velvet Cake | Red Velvet
uncommon: Cranberry Juice
uncommon: Fruit Punch
obvious: Grape
uncommon: Nectarine
uncommon: Rhubarb Crumble
obvious: Paprika | Paprika Powder
uncommon: Sriracha Sauce
uncommon: Tabasco
rare: Harissa Paste
uncommon: Tandoori Chicken | Tandoori
uncommon: Chicken Tikka Masala
uncommon: Curry
rare: Kashmiri Chili | Kashmiri Mirch
obvious: Kidney Bean | Rajma
uncommon: Borscht | Borsch | Borscht Soup
rare: Gazpacho Soup
obvious: Chorizo | Chorizo Sausage
uncommon: Pepperoni Pizza
uncommon: Bacon
uncommon: Sausage
uncommon: Watermelon Juice
uncommon: Strawberry Milkshake
uncommon: Strawberry Ice Cream
obvious: Cherry | Red Cherries

[#2] Name something you can slice.
Bread
Cheese
Cake
Pizza
Tomato
Apple
Cucumber
Onion
Potato
Ham
Salami
Pepperoni
Steak
Banana
Lemon
Orange
Watermelon
Melon
Carrot
Mushroom
Pie
Toast
Baguette
Loaf
Turkey
Roast Beef
Pineapple
Avocado
Mango
Egg
Sausage
Bacon
Kiwi
Peach
Pear
Zucchini | Courgette
Eggplant | Aubergine | Brinjal
Bell Pepper | Capsicum
@ uncommon
Lime
Grapefruit
Strawberry
Papaya
Cantaloupe
Honeydew
Plum
Nectarine
Apricot
Fig
Radish
Beetroot
Celery
Fennel
Ginger
Garlic
Shallot
Leek
Cabbage
Pumpkin
Sweet Potato
Yam
Cassava
Taro
Lotus Root
Daikon
Turnip
Parsnip
Jicama
Okra
Tofu
Paneer
Halloumi
Mozzarella
Cheddar
Brie
Gouda
Chicken Breast
Pork Belly
Lamb
Brisket
Prosciutto
Chorizo
Mortadella
Bologna | Baloney
Pastrami
Corned Beef
Spam
Salmon
Tuna
Sashimi
Smoked Salmon
Meatloaf
Terrine
Quiche
Lasagne | Lasagna
Cheesecake
Brownie
Banana Bread
Swiss Roll
Fruitcake
Pound Cake
Sponge Cake
Battenberg
Panettone
Stollen
Brioche
Sourdough
Rye Bread
Pumpernickel
Bagel
Ciabatta
Focaccia
Cornbread
Tart
Frittata
Spanish Omelette | Tortilla Espanola
Polenta
Fudge
Nougat
Sushi Roll
Kimbap | Gimbap
Doner Kebab
Shawarma
Gyro
Char Siu
Roast Chicken
Coconut
Dragon Fruit
Starfruit
Guava
Jackfruit
Golf Ball
Tennis Ball
Pie Chart
Paper
@ rare
Budget
Profit
Finger
Thumb
Log
Ice
Soap
Butter
Clay
Candle
Air
Life
Tissue Sample
Foam
Cardboard
Truffle
Bottarga
Jamon | Jamon Iberico
Lardo
Coppa
Biltong
Lap Cheong | Chinese Sausage
Morcilla
Haggis
Black Pudding
Kamaboko
Tamagoyaki
Castella
Baumkuchen
Pandoro
Kulfi
Halwa
Barfi
Kaju Katli
Dhokla
Pie Crust
# Added by pnpm prewarm
obvious: Meat
obvious: Loaf | Loaves
uncommon: Roast
obvious: Bread | Bread Loaf
obvious: Sandwich
uncommon: Burger | Hamburger
obvious: Chicken
uncommon: Fish
uncommon: Beef
obvious: Pork
uncommon: Mutton
uncommon: Liver
uncommon: Margarine
uncommon: Cookie
obvious: Pizza | Pizza Slice
uncommon: Wood
rare: Hand
rare: Skin
rare: Wrist
uncommon: Ball
obvious: Cake | Cake Slice
uncommon: Grape
uncommon: Cherry
uncommon: Pasta
uncommon: Jelly | Jell-O | Jello
uncommon: Lettuce
uncommon: Spring Onion
uncommon: Okra | Bhindi
rare: Bitter Gourd | Karela
rare: Bottle Gourd | Lauki
rare: Tinda
uncommon: Plantain

[#3] Name a food that's crunchy.
Crisps | Potato Chips | Chips
Apple
Carrot
Celery
Popcorn
Nut
Peanut
Almond
Cracker
Toast
Cereal
Cornflakes
Pretzel
Tortilla Chips | Nachos
Cucumber
Lettuce
Biscuit
Cookie
Granola
Taco
Fried Chicken
Bacon
Onion Rings
French Fries | Fries
Radish
Bell Pepper
@ uncommon
Pork Rind | Chicharron | Pork Crackling | Crackling
Ice
Hard Candy
Peanut Brittle
Toffee
Croutons
Grissini | Breadsticks
Rice Cake
Water Chestnut
Jicama
Sugar Snap Pea
Fennel
Corn Nuts
Poppadom | Papad | Papadum
Samosa
Onion Bhaji | Pakora | Bhaji
Spring Roll
Tempura
Schnitzel
Fish Finger | Fish Stick
Chicken Nugget
Hash Brown
Churros
Biscotti
Ginger Snap | Gingernut
Wafer
Meringue
Honeycomb | Cinder Toffee | Hokey Pokey
Pistachio
Cashew
Walnut
Hazelnut
Pecan
Sunflower Seed
Pumpkin Seed
Cheese Puffs
Tostada
Dosa
Falafel
Croquette
Calamari | Fried Calamari
Bruschetta
Matzo
Granola Bar
Puffed Rice
Lollipop
Candy Cane
Ice Cream Cone
Creme Brulee
Bean Sprouts
Iceberg Lettuce
Coleslaw
Gherkin
Pear
Crispbread | Knackebrod
@ rare
Macadamia
Sesame Snaps
Chikki
Prawn Crackers | Krupuk
Seaweed Snack
Senbei | Rice Crackers
Pita Chips
Bagel Chips
Kale Chips
Banana Chips
Plantain Chips
Cassava Chips
Fried Onions
Crispy Duck
Rosti
Latke
Brandy Snap
Vada
Murukku | Chakli
Bhujia | Sev
Bombay Mix | Chevda
Bhel Puri
Arancini
Pork Scratchings
Crab Rangoon
Fried Wonton
Popcorn Chicken
Crostini
Melba Toast
Rusk
Zwieback
Lavash
Oatcake
Gobstopper
Butterscotch
Rock Candy
Tahdig
Socarrat
Asian Pear
Lotus Root
Bamboo Shoots
Daikon
Romaine
Kimchi
Kohlrabi
Pani Puri
Kettle Chips
Tortilla Strips
Fried Shallots
Crispy Seaweed
Chana Dal Namkeen | Namkeen
@ uncommon
Corn Chips
Doritos
Pringles
Cheetos
Digestive Biscuit | Digestive
Tonkatsu | Katsu
Snow Pea
Chicken Wings
Fish and Chips
Egg Roll
Potsticker | Fried Dumpling
Kit Kat
Baklava
Jalebi
Baguette
Roast Potatoes
@ rare
Cheese Straws
Roasted Chickpeas
Graham Cracker
Hobnob
Cream Cracker
Rich Tea
Animal Crackers
Fried Tofu
Karaage
Kachori
Mathri
Khakhra
Fafda
Baby Carrots
Crispy Chicken Skin
Battered Fish
Scampi
Crispy Pork Belly
Lechon
Gyoza
Kettle Corn | Caramel Corn
Praline
Cannoli
Mille-feuille
Filo Pastry | Phyllo
Imarti
Croissant
Thin Crust Pizza
Potato Wedges
Tater Tots
# Added by pnpm prewarm
obvious: Crisps | Potato Crisps | Lays
obvious: Celery | Celery Sticks
obvious: Popcorn | Pop Corn
uncommon: Corn Flakes
obvious: Tortilla Chips | Tortilla Chip | Nacho
obvious: Onion Rings | Onion Ring
uncommon: Ice | Ice Cubes
uncommon: Hard Candy
uncommon: Snap Pea
uncommon: Pea Pod
uncommon: Green Bean
uncommon: Broccoli
obvious: Cauliflower
uncommon: Cabbage
uncommon: Chicken Nugget | Nuggets
obvious: Seeds | Seed
rare: Kurkure
rare: Chivda
rare: Khakra
uncommon: Taco Shell
uncommon: Dosa | Crispy Dosa
rare: Masala Dosa
rare: Matzah
uncommon: Rice Krispies
uncommon: Puffed Rice | Murmura
uncommon: Waffle Cone
uncommon: Pickle
uncommon: Sauerkraut
uncommon: Garlic Bread
uncommon: Oreo
rare: Crunchie
uncommon: Muesli
obvious: Corn
uncommon: Corn on the Cob
obvious: Bacon | Crispy Bacon

[#4] Name something that comes in a jar.
Jam | Preserves
Honey
Pickle
Peanut Butter
Mayonnaise | Mayo
Mustard
Chocolate Spread | Nutella
Olive
Salsa
Pasta Sauce
Baby Food
Instant Coffee
Marmalade
Jelly
Cookie
Sweets | Candy
Pesto
Capers
Sauerkraut
Kimchi
Gherkin
Jalapeno
Applesauce
Lemon Curd
Coins | Money
Candle
Face Cream | Moisturiser | Moisturizer
Petroleum Jelly | Vaseline
Spice
@ uncommon
Ketchup
Marmite
Vegemite
Firefly
Garlic
Curry Paste
Chutney
Lime Pickle | Achaar | Indian Pickle
Relish
Horseradish
Tahini
Almond Butter
Dulce de Leche
Caramel Sauce
Maraschino Cherry
Pickled Onions | Cocktail Onions
Anchovies
Artichoke Hearts
Sun-dried Tomato
Beetroot
Cranberry Sauce
Miso
Chili Crisp | Chilli Oil
Ghee
Coconut Oil
Caviar
Hair Gel
Sugar
Jelly Beans
Gumball
Marbles
Biscuit
Pate
Mincemeat
Tomato Sauce
Pasta
Yogurt
Cotton Wool Balls | Cotton Balls
Tip | Tips
Fish Roe
Pickled Ginger | Gari
Peppers
Green Olives
Black Olives
Honeycomb
@ rare
Piccalilli
Gochujang
Sambal
Harissa
Apple Butter
Compote
Lingonberry Jam
Mint Sauce
Tartar Sauce
Aioli
Overnight Oats
Sourdough Starter
Kombucha
Moonshine
Umeboshi
Preserved Lemons
Foie Gras
Lip Balm
Bath Salts
Salt
Loose Tea
Specimen
Spider
Bug
Buttons
Sand
Seashell
Seeds
Nails
Paperclips
Pens
Paintbrushes
Cheese Dip | Queso
Alfredo Sauce
Curry Sauce
Mole
Passata
Molasses
Royal Jelly
Manuka Honey
Pickled Eggs
Pickled Herring
Roasted Peppers
Goose Fat
Bone Broth
Fermented Tofu
Chili Paste
Ginger Paste
Nut Butter
Marshmallow Fluff | Fluff
Brain
@ uncommon
Cornichon
Hummus
Strawberry Jam
Raspberry Jam
Grape Jelly
Bolognese Sauce
Sprinkles
Nut
Horlicks
@ rare
Dijon Mustard
Branston Pickle
Pickled Red Cabbage
Pickled Walnuts
Pickled Okra
Giardiniera
Banana Peppers
Pepperoncini
Tapenade
Baba Ganoush
Apricot Jam
Blackcurrant Jam
Fig Jam
Mango Chutney
Tamarind Chutney
Mango Pickle | Aam ka Achaar
Rollmops
Gefilte Fish
Arrabbiata Sauce
Korma Sauce
Satay Sauce
Black Bean Sauce
Hoisin Sauce
Chili Jam
Ajvar
Bouillon Paste
Cashew Butter
Cookie Butter | Biscoff Spread
Glitter
Paint
Slime
Bubble Mixture
Hand Cream
Body Butter
Hair Wax
Ointment
Vapor Rub | Vicks VapoRub
Tiger Balm
Coffee Beans
Ground Coffee
Cocoa Powder
Hot Chocolate
Bovril
Ovaltine
# Added by pnpm prewarm
obvious: Honey | Honey Jar
obvious: Peanut Butter | Peanut Butter Jar
uncommon: Coffee
uncommon: Apple Sauce
uncommon: Penny
obvious: Face Cream | Cream
uncommon: Herbs
uncommon: Flour
uncommon: Rice
uncommon: Lentil
uncommon: Beans
uncommon: Oats
uncommon: Cereal
uncommon: Peanut
uncommon: Raisin
uncommon: Dried Fruit
uncommon: Insect
uncommon: Beads
uncommon: Water
uncommon: Oil
uncommon: Butter
uncommon: Lard
rare: Curd
rare: Dahi
rare: Achar
uncommon: Peanut Sauce
rare: Satay Sauce | Satay
uncommon: Garlic Paste
rare: Ginger Garlic Paste
uncommon: Tomato Paste
uncommon: Puree
obvious: Pasta Sauce | Pasta Sauce Jar
rare: Alfredo Sauce | Alfredo
uncommon: Bolognese
uncommon: Marinara
rare: Bournvita
rare: Complan
uncommon: Cocoa
uncommon: Glue
uncommon: Vitamins
uncommon: Pill
uncommon: Medicine
uncommon: Wax
rare: Shoe Polish

[#6] Name something round that you can eat.
< fruits
! Banana
! Plantain
! Pineapple
! Starfruit
! Rhubarb
! Tamarind
! Finger Lime
! Soursop
! Jackfruit
! Papaya
! Pawpaw
! Avocado
! Pear
! Date
! Dragon Fruit
! Prickly Pear
! Feijoa
Pea
Chickpea
Meatball
Dumpling
Pizza
Pancake
Cookie
Biscuit
Doughnut
Bagel
Tortilla
Roti
Pita
Crumpet
English Muffin
Burger Bun
Bao
Mantou
Gulab Jamun
Ladoo | Laddu
Rasgulla
Mochi
Dango
Chocolate Truffle
Gobstopper
Lollipop
Macaron
Cupcake
Muffin
Pie
Tart
Quiche
Cheesecake
Cake
Edam
Gouda
Mozzarella
Burrata
Camembert
Brie
Onion
Potato
Cabbage
Lettuce
Brussels Sprouts
Radish
Turnip
Beetroot
Pumpkin
Cherry Tomato
Mushroom
Garlic
Shallot
Swede | Rutabaga
Celeriac
Kohlrabi
Falafel
Arancini
Scotch Egg
Fish Ball
Takoyaki
Hush Puppy
Cake Pop
Dinner Roll
Burger | Hamburger
Fishcake
Crepe
Waffle
Dosa
Uttapam
Appam
Idli
Vada | Medu Vada
Pani Puri
Bonda
Kachori
Puri
Poppadom
Tostada
Pupusa
Arepa
Rice Cake
Mooncake
Sesame Ball
Tangyuan
Bonbon
Peppercorn
Gumball
Malt Ball
Jawbreaker
Matzo Ball
Kofta
Meat Pie
Pork Pie
Chapati
Naan
Paratha
Bhatura
Luchi
Kulcha
Simit
Melon Pan
Anpan
Concha
Babybel
Wheel of Cheese
Egg Yolk
Quail Egg
Grape Tomato
Lentil
Soybean
Black-eyed Pea
Corn Kernel
Cauliflower
Onigiri | Rice Ball
Brigadeiro
Rum Ball
Energy Ball
Cheese Ball
Hot Cross Bun
Chelsea Bun
Cinnamon Roll
Danish Pastry
Pain au Raisin
Pizzelle
Stroopwafel
Alfajor
Dorayaki
Wagashi
Jaffa Cake
Oreo
Cracker
# Added by pnpm prewarm
Pita Bread
Naan Bread
Bun
Bread Roll
Roll
Cheese
Cheese Wheel
Mozzarella Ball
Egg
Boiled Egg
Beetroot | Beet
Brussels Sprouts | Brussels Sprout | Sprouts
Squash
Ferrero Rocher
Maltesers | Malteser
Macaroon
Laddoo
Rasmalai
Pizza Bites
Golgappa
Pani Puri | Puchka
Corn
Sweetcorn
Beans | Bean
Edamame
Popcorn
Cheerios
Cereal
Ritz Cracker | Ritz
Cheeseburger
Patty
Fish Cake
Crab Cake
Pizza | Pizza Base
Pretzel
Bialy
Scone
Ice Cream | Scoop of Ice Cream

[#7] Name something sweet that you can eat.
< desserts
< fruits
! Lemon
! Lime
! Key Lime
! Kaffir Lime
! Persian Lime
! Finger Lime
! Olive
! Tomato
! Rhubarb
! Sloe
! Citron
! Bergamot
! Calamansi
! Sudachi
! Rangpur
! Noni
! Ackee
! Breadfruit
! Plantain
! Avocado
! Tamarind
! Seville Orange
! Crab Apple
! Chokecherry
! Chokeberry
! Barberry
! Bearberry
! Cranberry
! Sour Cherry
! Gooseberry
! Ume
! Miracle Fruit
Honey
Sugar
Jam
Maple Syrup
Cotton Candy | Candy Floss | Fairy Floss
Sweet Potato
Sweetcorn | Sweet Corn
Raisin
Sultana
Prune
Condensed Milk
Golden Syrup
Molasses | Treacle
Jaggery | Gur
Brioche
Banana Bread
Babka
Concha
Pan Dulce
Melon Pan
Hot Cross Bun
Chelsea Bun
Teacake
Malt Loaf
Stollen
Sweets | Candy
Cereal
Granola
# Added by pnpm prewarm
Cake
Pie
Tart
Pudding
Jelly | Jello
Syrup
Brown Sugar
Fruit
Dried Fruit
Mithai
French Toast
Sweet Bread
Egg Tart
Carrot
Corn
Pea
Honeycomb
Chocolate Spread | Nutella
Pop Tart
Twinkie
Oreo
Kit Kat
Snickers
Mars Bar
M&M's | M&Ms
Skittles
Starburst
Haribo
Smarties
Cadbury
Hershey's
Toblerone
`;
export default seeds;
