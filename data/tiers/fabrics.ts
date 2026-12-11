// Answer tiers for the scored prompts (see data/puzzles/build.ts). Drafted from Wikipedia page
// views by scripts/tiers.ts, then edited by hand. Answers not listed are obvious.
const tiers = `
[fabrics-1 #1] Name a fabric, textile or fibre.
uncommon: Muslin | Mulmul | Felt | Twill | Brocade | Tweed | Lace | Gabardine | Pashmina | Ramie | Acetate | Neoprene | Kanjeevaram | Damask | Seersucker | Gingham | Moleskin | Worsted | Acrylic | Chiffon | Taffeta | Gauze | Chintz | Microfibre | Jersey | Duck | Terry Cloth | Velour | Poplin | Chambray | Cambric | Batiste | Ikat | Shahtoosh | Percale | Sateen | Fleece | Maheshwari | Serge | Tulle | Organza | Chanderi | Khadi | Kalamkari | Crepe de Chine | Crepe | Jamdani | Camel Hair
rare: Velveteen | Georgette | Phulkari | Mesh | Bandhani | Tussar | Sharkskin | Charmeuse | Kantha | Chikankari | Banarasi | Faux Fur | Voile | Zardozi | Cupro | Eri Silk | Shantung | Dupioni | Paithani | Drill | Muga Silk | Pochampally | Organdy | Bagru | Cashmere | Lawn | Loden | Kasuti | Kota Doria | Angora | Leheriya | Patola | Melton | Chenille | Gota Patti | Boucle | Tant | Sambalpuri | Oxford Cloth | Mysore Silk | Baluchari | Ajrakh | Sanganeri

[fabrics-1 #2] Name a plant fibre or a fabric made from one.
uncommon: Jute | Canvas | Muslin | Mulmul | Ramie | Seersucker | Gingham | Moleskin | Chintz | Duck | Terry Cloth | Poplin | Chambray
rare: Cambric | Batiste | Percale | Sateen | Khadi | Velveteen | Voile | Drill | Organdy | Lawn | Oxford Cloth

[fabrics-1 #3] Name a fabric or textile that isn't specifically Indian.
uncommon: Jute | Gore-Tex | Mohair | Velvet | Canvas | Satin | Spandex | Muslin | Felt | Twill | Brocade | Tweed | Lace | Gabardine | Ramie | Acetate | Neoprene | Damask | Seersucker | Gingham | Moleskin | Worsted | Acrylic | Chiffon | Taffeta | Gauze | Chintz | Microfibre | Jersey | Duck | Terry Cloth | Velour | Poplin | Chambray | Cambric
rare: Batiste | Percale | Sateen | Fleece | Serge | Tulle | Organza | Crepe de Chine | Crepe | Camel Hair | Velveteen | Georgette | Mesh | Sharkskin | Charmeuse | Faux Fur | Voile | Cupro | Shantung | Dupioni | Drill | Organdy | Cashmere | Lawn | Loden | Angora | Melton | Chenille | Boucle | Oxford Cloth

[fabrics-1 #4] Name a plant-based or synthetic fabric or fibre.
uncommon: Denim | Linen | Calico | Corduroy | Jute | Gore-Tex | Canvas | Spandex | Muslin | Mulmul | Ramie | Acetate | Neoprene | Seersucker | Gingham | Moleskin | Acrylic | Chintz | Microfibre | Duck
rare: Terry Cloth | Poplin | Chambray | Cambric | Batiste | Percale | Sateen | Fleece | Khadi | Velveteen | Faux Fur | Voile | Cupro | Drill | Organdy | Lawn | Oxford Cloth

[fabrics-1 #5] Name a fabric or fibre that doesn't come from an animal.
uncommon: Satin | Spandex | Muslin | Mulmul | Twill | Brocade | Lace | Ramie | Acetate | Neoprene | Damask | Seersucker | Gingham | Moleskin | Acrylic | Chiffon | Gauze | Chintz | Microfibre | Jersey | Duck | Terry Cloth | Velour | Poplin | Chambray | Cambric | Batiste | Ikat | Percale | Sateen | Fleece | Maheshwari | Tulle | Chanderi | Khadi
rare: Kalamkari | Crepe | Jamdani | Velveteen | Georgette | Phulkari | Mesh | Bandhani | Sharkskin | Kantha | Chikankari | Faux Fur | Voile | Zardozi | Cupro | Drill | Pochampally | Organdy | Bagru | Lawn | Kasuti | Kota Doria | Leheriya | Chenille | Gota Patti | Tant | Sambalpuri | Oxford Cloth | Ajrakh | Sanganeri

[fabrics-2 #1] Name a fabric, textile or fibre.
uncommon: Muslin | Mulmul | Felt | Twill | Brocade | Tweed | Lace | Gabardine | Pashmina | Ramie | Acetate | Neoprene | Kanjeevaram | Damask | Seersucker | Gingham | Moleskin | Worsted | Acrylic | Chiffon | Taffeta | Gauze | Chintz | Microfibre | Jersey | Duck | Terry Cloth | Velour | Poplin | Chambray | Cambric | Batiste | Ikat | Shahtoosh | Percale | Sateen | Fleece | Maheshwari | Serge | Tulle | Organza | Chanderi | Khadi | Kalamkari | Crepe de Chine | Crepe | Jamdani | Camel Hair
rare: Velveteen | Georgette | Phulkari | Mesh | Bandhani | Tussar | Sharkskin | Charmeuse | Kantha | Chikankari | Banarasi | Faux Fur | Voile | Zardozi | Cupro | Eri Silk | Shantung | Dupioni | Paithani | Drill | Muga Silk | Pochampally | Organdy | Bagru | Cashmere | Lawn | Loden | Kasuti | Kota Doria | Angora | Leheriya | Patola | Melton | Chenille | Gota Patti | Boucle | Tant | Sambalpuri | Oxford Cloth | Mysore Silk | Baluchari | Ajrakh | Sanganeri

[fabrics-2 #2] Name an animal fibre or a fabric made from one.
uncommon: Pashmina | Kanjeevaram | Worsted | Taffeta | Shahtoosh | Serge | Organza | Crepe de Chine | Camel Hair | Tussar | Charmeuse | Banarasi | Eri Silk | Shantung
rare: Dupioni | Paithani | Muga Silk | Cashmere | Loden | Angora | Patola | Melton | Boucle | Mysore Silk | Baluchari

[fabrics-2 #3] Name an Indian textile or craft, or a cotton fabric.
uncommon: Terry Cloth | Poplin | Chambray | Cambric | Batiste | Ikat | Shahtoosh | Percale | Sateen | Maheshwari | Chanderi | Khadi | Kalamkari | Jamdani | Velveteen | Phulkari | Bandhani | Tussar | Kantha | Chikankari | Banarasi | Voile | Zardozi
rare: Eri Silk | Paithani | Drill | Muga Silk | Pochampally | Organdy | Bagru | Lawn | Kasuti | Kota Doria | Leheriya | Patola | Gota Patti | Tant | Sambalpuri | Oxford Cloth | Mysore Silk | Baluchari | Ajrakh | Sanganeri

[fabrics-2 #4] Name an animal-based or synthetic fabric or fibre.
uncommon: Gore-Tex | Mohair | Spandex | Felt | Tweed | Gabardine | Pashmina | Acetate | Neoprene | Kanjeevaram | Worsted | Acrylic | Taffeta | Microfibre | Shahtoosh | Fleece | Serge | Organza | Crepe de Chine | Camel Hair
rare: Tussar | Charmeuse | Banarasi | Faux Fur | Cupro | Eri Silk | Shantung | Dupioni | Paithani | Muga Silk | Cashmere | Loden | Angora | Patola | Melton | Boucle | Mysore Silk | Baluchari

[fabrics-2 #5] Name a fabric or fibre that doesn't come from a plant.
uncommon: Brocade | Tweed | Lace | Gabardine | Pashmina | Acetate | Neoprene | Kanjeevaram | Damask | Worsted | Acrylic | Chiffon | Taffeta | Gauze | Microfibre | Jersey | Velour | Ikat | Shahtoosh | Fleece | Maheshwari | Serge | Tulle | Organza | Chanderi | Kalamkari | Crepe de Chine | Crepe | Jamdani | Camel Hair | Georgette | Phulkari | Mesh | Bandhani | Tussar | Sharkskin
rare: Charmeuse | Kantha | Chikankari | Banarasi | Faux Fur | Zardozi | Cupro | Eri Silk | Shantung | Dupioni | Paithani | Muga Silk | Pochampally | Bagru | Cashmere | Loden | Kasuti | Kota Doria | Angora | Leheriya | Patola | Melton | Chenille | Gota Patti | Boucle | Tant | Sambalpuri | Mysore Silk | Baluchari | Ajrakh | Sanganeri

[fabrics-3 #1] Name a fabric, textile or fibre.
uncommon: Muslin | Mulmul | Felt | Twill | Brocade | Tweed | Lace | Gabardine | Pashmina | Ramie | Acetate | Neoprene | Kanjeevaram | Damask | Seersucker | Gingham | Moleskin | Worsted | Acrylic | Chiffon | Taffeta | Gauze | Chintz | Microfibre | Jersey | Duck | Terry Cloth | Velour | Poplin | Chambray | Cambric | Batiste | Ikat | Shahtoosh | Percale | Sateen | Fleece | Maheshwari | Serge | Tulle | Organza | Chanderi | Khadi | Kalamkari | Crepe de Chine | Crepe | Jamdani | Camel Hair
rare: Velveteen | Georgette | Phulkari | Mesh | Bandhani | Tussar | Sharkskin | Charmeuse | Kantha | Chikankari | Banarasi | Faux Fur | Voile | Zardozi | Cupro | Eri Silk | Shantung | Dupioni | Paithani | Drill | Muga Silk | Pochampally | Organdy | Bagru | Cashmere | Lawn | Loden | Kasuti | Kota Doria | Angora | Leheriya | Patola | Melton | Chenille | Gota Patti | Boucle | Tant | Sambalpuri | Oxford Cloth | Mysore Silk | Baluchari | Ajrakh | Sanganeri

[fabrics-3 #2] Name an Indian textile, fabric or craft.
uncommon: Kalamkari | Jamdani | Phulkari | Bandhani | Tussar | Kantha | Chikankari | Banarasi | Zardozi | Eri Silk | Paithani | Muga Silk | Pochampally | Bagru
rare: Kasuti | Kota Doria | Leheriya | Patola | Gota Patti | Tant | Sambalpuri | Mysore Silk | Baluchari | Ajrakh | Sanganeri

[fabrics-3 #3] Name a cotton or silk fabric.
uncommon: Moleskin | Taffeta | Chintz | Duck | Terry Cloth | Poplin | Chambray | Cambric | Batiste | Percale | Sateen | Organza | Khadi | Crepe de Chine | Velveteen | Tussar | Charmeuse
rare: Banarasi | Voile | Eri Silk | Shantung | Dupioni | Paithani | Drill | Muga Silk | Organdy | Lawn | Patola | Oxford Cloth | Mysore Silk | Baluchari

[fabrics-3 #4] Name a fabric or textile that isn't specifically Indian.
uncommon: Jute | Gore-Tex | Mohair | Velvet | Canvas | Satin | Spandex | Muslin | Felt | Twill | Brocade | Tweed | Lace | Gabardine | Ramie | Acetate | Neoprene | Damask | Seersucker | Gingham | Moleskin | Worsted | Acrylic | Chiffon | Taffeta | Gauze | Chintz | Microfibre | Jersey | Duck | Terry Cloth | Velour | Poplin | Chambray | Cambric
rare: Batiste | Percale | Sateen | Fleece | Serge | Tulle | Organza | Crepe de Chine | Crepe | Camel Hair | Velveteen | Georgette | Mesh | Sharkskin | Charmeuse | Faux Fur | Voile | Cupro | Shantung | Dupioni | Drill | Organdy | Cashmere | Lawn | Loden | Angora | Melton | Chenille | Boucle | Oxford Cloth

[fabrics-3 #5] Name an animal-based or synthetic fabric or fibre.
uncommon: Gore-Tex | Mohair | Spandex | Felt | Tweed | Gabardine | Pashmina | Acetate | Neoprene | Kanjeevaram | Worsted | Acrylic | Taffeta | Microfibre | Shahtoosh | Fleece | Serge | Organza | Crepe de Chine | Camel Hair
rare: Tussar | Charmeuse | Banarasi | Faux Fur | Cupro | Eri Silk | Shantung | Dupioni | Paithani | Muga Silk | Cashmere | Loden | Angora | Patola | Melton | Boucle | Mysore Silk | Baluchari
`;
export default tiers;
