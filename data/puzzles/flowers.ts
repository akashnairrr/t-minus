import { defineCategory } from "./build";
import tiers from "../tiers/flowers";

// Tags: bu = grows from a bulb, corm or tuber, ds = daisy family, bc = buttercup family,
// ir = iris family, rf = rose family, or = orchid, ly = "lily" in its name, cl = climber,
// sh = flowering shrub or tree, pe = named after a person, co = also a colour name,
// am / za / au = native to the Americas / South Africa / Australia
const data = `
sh rf co: Rose
sh rf: Dog Rose
bu: Tulip
ds: Daisy
ds am: Sunflower
bu ly: Lily
bu ly: Tiger Lily
bu ly za: Calla Lily | Arum Lily
ly bu: Daylily | Day Lily
ly: Water Lily
bu ly: Lily of the Valley
ly: Peace Lily
bu ly: Easter Lily
bu ly: Stargazer Lily
or co: Orchid
or: Moth Orchid | Phalaenopsis
or am: Cattleya
or: Dendrobium
or: Cymbidium
or: Lady's Slipper | Lady's Slipper Orchid
or: Bee Orchid
or: Vanda
or am: Oncidium
or am: Ghost Orchid
or am: Vanilla Orchid
bu: Daffodil | Narcissus
co: Carnation | Dianthus
sh co: Lavender
ds am: Marigold
ds: Chrysanthemum | Mum
ds bu am pe: Dahlia
co: Peony | Paeony
sh: Hydrangea
bu ir: Iris
co: Poppy
co: Violet
co: Pansy
am: Petunia
bu pe: Begonia
za: Geranium | Pelargonium
sh: Hibiscus
cl sh: Jasmine
Lotus
sh pe co: Magnolia
sh pe: Camellia
sh pe: Gardenia
sh: Azalea
sh: Rhododendron
sh co: Lilac
bu co: Hyacinth
bu: Grape Hyacinth | Muscari
bu ir: Crocus
bu: Snowdrop
bu: Snowflake | Leucojum
bu: Bluebell
bu: Fritillary | Snake's Head Fritillary
bu: Cyclamen
Forget-me-not
Foxglove
am: Lupin | Lupine
Snapdragon
cl: Sweet Pea
ds am pe: Zinnia
ds am: Cosmos
ds: Aster
ds za pe: Gerbera
bu ir za pe: Freesia
bu ir za: Gladiolus
bu ir za: Crocosmia | Montbretia
ir za pe: Watsonia
ir za: Ixia
bu bc: Anemone
bu bc: Ranunculus
bc: Buttercup
bc: Delphinium | Larkspur
bc am: Columbine | Aquilegia
bc: Hellebore | Christmas Rose
bc: Monkshood | Aconite
bc: Pasqueflower
bc: Love-in-a-mist | Nigella
bc: Marsh Marigold | Kingcup
cl bc: Clematis
ds: Dandelion
Clover
ds co: Cornflower
co: Primrose
Cowslip
cl am: Morning Glory
cl: Honeysuckle
cl pe: Wisteria
cl am pe: Bougainvillea
sh am pe co: Fuchsia
pe: Lobelia
Impatiens | Busy Lizzie
sh am pe: Poinsettia
am pe: Plumeria | Frangipani
za pe: Bird of Paradise | Strelitzia
sh za: Protea
ds: Edelweiss
sh co: Heather
sh: Gorse
ds: Thistle
bu: Amaryllis
bu: Allium
za: Agapanthus
Anthurium
Sweet William
Hollyhock
Bleeding Heart
Salvia
Verbena
cl am: Nasturtium
Alyssum
am: Phlox
ds am: Black-eyed Susan | Rudbeckia
ds am: Echinacea | Coneflower
ds: Yarrow
ds: Chamomile
ds: Calendula | Pot Marigold
ds za: Gazania
ds za: Osteospermum | African Daisy
ds au: Strawflower | Everlasting Daisy
ds am: Coreopsis
ds am pe: Gaillardia | Blanket Flower
Stock
Wallflower
co: Periwinkle
sh: Oleander
sh au: Bottlebrush
cl am: Passion Flower
cl am pe: Mandevilla
cl am: Trumpet Vine
cl am: Moonflower
cl pe: Hoya | Wax Flower
sh pe: Forsythia
sh pe: Buddleia | Butterfly Bush
rf: Cherry Blossom | Sakura
rf: Apple Blossom
rf sh: Hawthorn | May Blossom
rf: Meadowsweet
rf: Potentilla
rf: Geum
bu: Tuberose
Rafflesia
Titan Arum | Corpse Flower
au: Kangaroo Paw
sh au: Waratah
au: Sturt's Desert Pea
au: Golden Wattle | Wattle
sh au: Grevillea
au: Flannel Flower
za: Clivia
bu za: Nerine
za pe: Red Hot Poker | Kniphofia
bu: Canna | Canna Lily
pe: Hosta
am: Penstemon
co: Amaranth
bu ir co: Saffron Crocus
`;

export const flowers = defineCategory({
  slug: "flowers",
  name: "Flowers",
  data,
  tiers,
  sets: [
    [
      ["*", "Name a flower."],
      ["bu", "Name a flower that grows from a bulb, corm or tuber."],
      ["bu,sh", "Name a flower that grows from a bulb, corm or tuber, or a flowering shrub or tree."],
      ["-am", "Name a flower that isn't native to the Americas."],
      ["co,pe", "Name a flower that is also a colour, or that is named after a person."],
      ["co", "Name a flower that is also a colour name (like violet)."],
      ["ly", 'Name a flower with "lily" in its name.'],
    ],
    [
      ["*", "Name a flower."],
      ["-bu", "Name a flower that doesn't grow from a bulb, corm or tuber."],
      ["ds,bc,ir", "Name a flower like a daisy, a buttercup or an iris (sunflowers, anemones and crocuses count)."],
      ["za,au,am", "Name a flower native to the Americas, South Africa or Australia."],
      ["-sh", "Name a flower that doesn't grow on a shrub or a tree."],
      ["or", "Name an orchid."],
      ["ly", 'Name a flower with "lily" in its name.'],
    ],
    [
      ["*", "Name a flower."],
      ["-am", "Name a flower that isn't native to the Americas."],
      ["za,au,am", "Name a flower native to the Americas, South Africa or Australia."],
      ["co,pe", "Name a flower that is also a colour, or that is named after a person."],
      ["bu,sh", "Name a flower that grows from a bulb, corm or tuber, or a flowering shrub or tree."],
      ["cl", "Name a climbing flower."],
      ["pe", "Name a flower named after a person (like the dahlia)."],
    ],
  ],
});
