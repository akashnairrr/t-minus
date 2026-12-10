import { defineCategory } from "./build";

// Tags: pl = plant fibre, an = animal fibre, syn = synthetic or man-made, ct = usually cotton,
// sk = silk, wl = wool, in = Indian textile or craft, em = Indian embroidery, print or dyeing style
const data = `
# Plant fibres
pl: Cotton
pl: Linen
pl: Hemp
pl: Jute | Hessian | Burlap
pl: Ramie
pl: Bamboo
pl ct: Calico
pl ct: Muslin
pl ct: Denim
pl ct: Corduroy
pl ct: Canvas
pl ct: Chambray
pl ct: Poplin
pl ct: Gingham
pl ct: Seersucker
pl ct: Chintz
pl ct: Voile
pl ct: Lawn
pl ct: Cambric
pl ct: Batiste
pl ct: Oxford Cloth
pl ct: Terry Cloth | Towelling | Terry
pl ct: Velveteen
pl ct: Moleskin
pl ct: Drill
pl ct: Duck
pl ct: Organdy | Organdie
pl ct: Percale
pl ct: Sateen
pl ct in: Khadi | Khaddar
pl ct in: Madras
pl ct in: Mulmul | Mul
# Animal fibres
an sk: Silk
an wl: Wool
an: Cashmere
an: Mohair
an: Alpaca
an: Angora
an wl: Merino
an: Camel Hair
an: Vicuna
an in: Pashmina
an in: Shahtoosh
an wl: Tweed | Harris Tweed
an wl: Felt
an wl: Gabardine
an wl: Worsted
an wl: Serge
an wl: Melton
an wl: Loden
an wl: Boucle
an sk: Organza
an sk: Taffeta
an sk: Charmeuse
an sk: Crepe de Chine
an sk: Shantung
an sk: Dupioni | Dupion
an sk in: Tussar | Tussah
an sk in: Muga Silk | Muga
an sk in: Eri Silk | Eri
an sk in: Banarasi | Benarasi | Banarasi Silk
an sk in: Kanjeevaram | Kanchipuram | Kanjivaram
an sk in: Mysore Silk
an sk in: Paithani
an sk in: Baluchari
an sk in: Patola
# Synthetic and man-made
syn: Polyester | Terylene | Dacron
syn: Nylon
syn: Acrylic
syn: Spandex | Lycra | Elastane
syn: Fleece | Polar Fleece
syn: Microfibre | Microfiber
syn: Gore-Tex
syn: Neoprene
syn: Kevlar
syn: Polypropylene | Olefin
syn: Vinyl | PVC
syn: Rayon | Viscose
syn: Modal
syn: Lyocell | Tencel
syn: Acetate
syn: Cupro
syn: Faux Fur
# Any fibre
Velvet
Velour
Satin
Chiffon
Georgette
Crepe
Tulle
Lace
Brocade
Damask
Jersey
Flannel
Twill
Chenille
Tartan | Plaid
Gauze
Mesh
Sharkskin
in: Chanderi
in: Maheshwari
in: Sambalpuri
in: Pochampally
in: Jamdani
in: Kota Doria
in: Tant
in em: Bandhani | Bandhej
in em: Ikat
in em: Kalamkari
in em: Chikankari | Chikan
in em: Phulkari
in em: Ajrakh
in em: Kantha
in em: Leheriya
in em: Zardozi
in em: Bagru
in em: Sanganeri
in em: Gota Patti
in em: Kasuti
`;

export const fabrics = defineCategory({
  slug: "fabrics",
  name: "Fabrics & textiles",
  data,
  sets: [
    [
      ["*", "Name a fabric or textile."],
      ["pl", "Name a fabric made from a plant fibre."],
      ["an", "Name a fabric made from an animal fibre."],
      ["syn", "Name a synthetic or man-made fabric."],
      ["in", "Name an Indian textile or weave."],
      ["sk in", "Name an Indian silk."],
      ["^c", "Name a fabric starting with C."],
    ],
    [
      ["*", "Name a fabric or textile."],
      ["ct", "Name a fabric usually made from cotton."],
      ["sk", "Name a silk fabric."],
      ["wl", "Name a wool fabric."],
      ["syn", "Name a synthetic fabric."],
      ["in", "Name an Indian textile or weave."],
      ["em", "Name an Indian embroidery, print or dyeing style."],
    ],
    [
      ["*", "Name a fabric or textile."],
      ["syn", "Name a synthetic or man-made fabric."],
      ["pl", "Name a plant-based fabric."],
      ["^s", "Name a fabric starting with S."],
      ["^t", "Name a fabric starting with T."],
      ["sk", "Name a silk fabric."],
      ["^m", "Name a fabric starting with M."],
    ],
  ],
});
