// Answer tiers for the scored prompts (see data/puzzles/build.ts). Drafted from Wikipedia page
// views by scripts/tiers.ts, then edited by hand. Answers not listed are obvious.
const tiers = `
[fabrics-1 #1] Name a fabric, textile or fibre.
uncommon: Calico | Felt | Twill | Brocade | Tweed | Lace | Gabardine | Pashmina | Ramie | Acetate | Neoprene | Kanjeevaram | Damask | Seersucker | Gingham | Moleskin | Worsted | Acrylic | Chiffon | Taffeta | Gauze | Chintz | Microfibre | Jersey | Duck | Terry Cloth | Velour | Poplin | Cambric | Ikat | Shahtoosh | Percale | Sateen | Fleece | Maheshwari | Serge | Tulle | Organza | Chanderi | Khadi | Kalamkari | Crepe de Chine | Crepe | Jamdani | Camel Hair | Velveteen | Georgette | Phulkari | Mesh | Faux Fur | Angora | Chenille
rare: Madras | Vicuna | Lyocell | Bandhani | Tussar | Sharkskin | Charmeuse | Kantha | Chikankari | Banarasi | Voile | Zardozi | Cupro | Eri Silk | Modal | Shantung | Dupioni | Paithani | Drill | Muga Silk | Pochampally | Organdy | Bagru | Lawn | Mulmul | Loden | Kasuti | Kota Doria | Leheriya | Chambray | Batiste | Patola | Melton | Gota Patti | Boucle | Tant | Sambalpuri | Oxford Cloth | Mysore Silk | Baluchari | Ajrakh | Sanganeri

[fabrics-1 #2] Name a plant fibre or a fabric made from one.
uncommon: Calico | Jute | Canvas | Muslin | Ramie | Seersucker | Gingham | Moleskin | Chintz | Duck | Terry Cloth | Poplin | Cambric | Percale
rare: Madras | Sateen | Khadi | Velveteen | Voile | Drill | Organdy | Lawn | Mulmul | Chambray | Batiste | Oxford Cloth

[fabrics-1 #3] Name a fabric or textile that isn't specifically Indian.
uncommon: Calico | Gore-Tex | Mohair | Velvet | Canvas | Satin | Spandex | Muslin | Felt | Twill | Brocade | Tweed | Lace | Gabardine | Ramie | Acetate | Neoprene | Damask | Seersucker | Gingham | Moleskin | Worsted | Acrylic | Chiffon | Taffeta | Gauze | Chintz | Microfibre | Jersey | Duck | Terry Cloth | Velour | Poplin | Cambric | Percale | Sateen | Faux Fur | Angora | Chenille
rare: Vicuna | Lyocell | Fleece | Serge | Tulle | Organza | Crepe de Chine | Crepe | Camel Hair | Velveteen | Georgette | Mesh | Sharkskin | Charmeuse | Voile | Cupro | Modal | Shantung | Dupioni | Drill | Organdy | Lawn | Loden | Chambray | Batiste | Melton | Boucle | Oxford Cloth

[fabrics-1 #4] Name a plant-based or synthetic fabric or fibre.
uncommon: Linen | Calico | Corduroy | Jute | Gore-Tex | Canvas | Spandex | Muslin | Ramie | Acetate | Neoprene | Seersucker | Gingham | Moleskin | Acrylic | Chintz | Microfibre | Duck | Terry Cloth | Poplin | Faux Fur
rare: Madras | Lyocell | Cambric | Percale | Sateen | Fleece | Khadi | Velveteen | Voile | Cupro | Modal | Drill | Organdy | Lawn | Mulmul | Chambray | Batiste | Oxford Cloth

[fabrics-1 #5] Name a fabric or fibre that doesn't come from an animal.
uncommon: Calico | Spandex | Muslin | Twill | Brocade | Lace | Ramie | Acetate | Neoprene | Damask | Seersucker | Gingham | Moleskin | Acrylic | Chiffon | Gauze | Chintz | Microfibre | Jersey | Duck | Terry Cloth | Velour | Poplin | Cambric | Ikat | Percale | Sateen | Fleece | Maheshwari | Tulle | Chanderi | Khadi | Kalamkari | Crepe | Jamdani | Velveteen | Faux Fur | Chenille
rare: Madras | Lyocell | Georgette | Phulkari | Mesh | Bandhani | Sharkskin | Kantha | Chikankari | Voile | Zardozi | Cupro | Modal | Drill | Pochampally | Organdy | Bagru | Lawn | Mulmul | Kasuti | Kota Doria | Leheriya | Chambray | Batiste | Gota Patti | Tant | Sambalpuri | Oxford Cloth | Ajrakh | Sanganeri

[fabrics-2 #1] Name a fabric, textile or fibre.
uncommon: Calico | Felt | Twill | Brocade | Tweed | Lace | Gabardine | Pashmina | Ramie | Acetate | Neoprene | Kanjeevaram | Damask | Seersucker | Gingham | Moleskin | Worsted | Acrylic | Chiffon | Taffeta | Gauze | Chintz | Microfibre | Jersey | Duck | Terry Cloth | Velour | Poplin | Cambric | Ikat | Shahtoosh | Percale | Sateen | Fleece | Maheshwari | Serge | Tulle | Organza | Chanderi | Khadi | Kalamkari | Crepe de Chine | Crepe | Jamdani | Camel Hair | Velveteen | Georgette | Phulkari | Mesh | Faux Fur | Angora | Chenille
rare: Madras | Vicuna | Lyocell | Bandhani | Tussar | Sharkskin | Charmeuse | Kantha | Chikankari | Banarasi | Voile | Zardozi | Cupro | Eri Silk | Modal | Shantung | Dupioni | Paithani | Drill | Muga Silk | Pochampally | Organdy | Bagru | Lawn | Mulmul | Loden | Kasuti | Kota Doria | Leheriya | Chambray | Batiste | Patola | Melton | Gota Patti | Boucle | Tant | Sambalpuri | Oxford Cloth | Mysore Silk | Baluchari | Ajrakh | Sanganeri

[fabrics-2 #2] Name an animal fibre or a fabric made from one.
uncommon: Pashmina | Kanjeevaram | Worsted | Taffeta | Shahtoosh | Serge | Organza | Crepe de Chine | Camel Hair | Tussar | Charmeuse | Banarasi | Eri Silk | Shantung | Angora
rare: Vicuna | Dupioni | Paithani | Muga Silk | Loden | Patola | Melton | Boucle | Mysore Silk | Baluchari

[fabrics-2 #3] Name an Indian textile or craft, or a cotton fabric.
uncommon: Calico | Poplin | Cambric | Ikat | Shahtoosh | Percale | Sateen | Maheshwari | Chanderi | Khadi | Kalamkari | Jamdani | Velveteen | Phulkari | Bandhani | Tussar | Kantha | Chikankari | Banarasi | Voile | Zardozi | Eri Silk | Paithani | Drill
rare: Madras | Muga Silk | Pochampally | Organdy | Bagru | Lawn | Mulmul | Kasuti | Kota Doria | Leheriya | Chambray | Batiste | Patola | Gota Patti | Tant | Sambalpuri | Oxford Cloth | Mysore Silk | Baluchari | Ajrakh | Sanganeri

[fabrics-2 #4] Name an animal-based or synthetic fabric or fibre.
uncommon: Mohair | Spandex | Felt | Tweed | Gabardine | Pashmina | Acetate | Neoprene | Kanjeevaram | Worsted | Acrylic | Taffeta | Microfibre | Shahtoosh | Fleece | Serge | Organza | Crepe de Chine | Camel Hair | Tussar | Faux Fur | Angora
rare: Vicuna | Lyocell | Charmeuse | Banarasi | Cupro | Eri Silk | Modal | Shantung | Dupioni | Paithani | Muga Silk | Loden | Patola | Melton | Boucle | Mysore Silk | Baluchari

[fabrics-2 #5] Name a fabric or fibre that doesn't come from a plant.
uncommon: Tweed | Lace | Gabardine | Pashmina | Acetate | Neoprene | Kanjeevaram | Damask | Worsted | Acrylic | Chiffon | Taffeta | Gauze | Microfibre | Jersey | Velour | Ikat | Shahtoosh | Fleece | Maheshwari | Serge | Tulle | Organza | Chanderi | Kalamkari | Crepe de Chine | Crepe | Jamdani | Camel Hair | Georgette | Phulkari | Mesh | Bandhani | Tussar | Sharkskin | Charmeuse | Faux Fur | Angora | Chenille
rare: Vicuna | Lyocell | Kantha | Chikankari | Banarasi | Zardozi | Cupro | Eri Silk | Modal | Shantung | Dupioni | Paithani | Muga Silk | Pochampally | Bagru | Loden | Kasuti | Kota Doria | Leheriya | Patola | Melton | Gota Patti | Boucle | Tant | Sambalpuri | Mysore Silk | Baluchari | Ajrakh | Sanganeri

[fabrics-3 #1] Name a fabric, textile or fibre.
uncommon: Calico | Felt | Twill | Brocade | Tweed | Lace | Gabardine | Pashmina | Ramie | Acetate | Neoprene | Kanjeevaram | Damask | Seersucker | Gingham | Moleskin | Worsted | Acrylic | Chiffon | Taffeta | Gauze | Chintz | Microfibre | Jersey | Duck | Terry Cloth | Velour | Poplin | Cambric | Ikat | Shahtoosh | Percale | Sateen | Fleece | Maheshwari | Serge | Tulle | Organza | Chanderi | Khadi | Kalamkari | Crepe de Chine | Crepe | Jamdani | Camel Hair | Velveteen | Georgette | Phulkari | Mesh | Faux Fur | Angora | Chenille
rare: Madras | Vicuna | Lyocell | Bandhani | Tussar | Sharkskin | Charmeuse | Kantha | Chikankari | Banarasi | Voile | Zardozi | Cupro | Eri Silk | Modal | Shantung | Dupioni | Paithani | Drill | Muga Silk | Pochampally | Organdy | Bagru | Lawn | Mulmul | Loden | Kasuti | Kota Doria | Leheriya | Chambray | Batiste | Patola | Melton | Gota Patti | Boucle | Tant | Sambalpuri | Oxford Cloth | Mysore Silk | Baluchari | Ajrakh | Sanganeri

[fabrics-3 #2] Name an Indian textile, fabric or craft.
uncommon: Jamdani | Phulkari | Bandhani | Tussar | Kantha | Chikankari | Banarasi | Zardozi | Eri Silk | Paithani | Muga Silk | Pochampally | Bagru | Mulmul
rare: Madras | Kasuti | Kota Doria | Leheriya | Patola | Gota Patti | Tant | Sambalpuri | Mysore Silk | Baluchari | Ajrakh | Sanganeri

[fabrics-3 #3] Name a cotton or silk fabric.
uncommon: Calico | Taffeta | Chintz | Duck | Terry Cloth | Poplin | Cambric | Percale | Sateen | Organza | Khadi | Crepe de Chine | Velveteen | Tussar | Charmeuse | Banarasi | Voile | Eri Silk
rare: Madras | Shantung | Dupioni | Paithani | Drill | Muga Silk | Organdy | Lawn | Mulmul | Chambray | Batiste | Patola | Oxford Cloth | Mysore Silk | Baluchari

[fabrics-3 #4] Name a fabric or textile that isn't specifically Indian.
uncommon: Calico | Gore-Tex | Mohair | Velvet | Canvas | Satin | Spandex | Muslin | Felt | Twill | Brocade | Tweed | Lace | Gabardine | Ramie | Acetate | Neoprene | Damask | Seersucker | Gingham | Moleskin | Worsted | Acrylic | Chiffon | Taffeta | Gauze | Chintz | Microfibre | Jersey | Duck | Terry Cloth | Velour | Poplin | Cambric | Percale | Sateen | Faux Fur | Angora | Chenille
rare: Vicuna | Lyocell | Fleece | Serge | Tulle | Organza | Crepe de Chine | Crepe | Camel Hair | Velveteen | Georgette | Mesh | Sharkskin | Charmeuse | Voile | Cupro | Modal | Shantung | Dupioni | Drill | Organdy | Lawn | Loden | Chambray | Batiste | Melton | Boucle | Oxford Cloth

[fabrics-3 #5] Name an animal-based or synthetic fabric or fibre.
uncommon: Mohair | Spandex | Felt | Tweed | Gabardine | Pashmina | Acetate | Neoprene | Kanjeevaram | Worsted | Acrylic | Taffeta | Microfibre | Shahtoosh | Fleece | Serge | Organza | Crepe de Chine | Camel Hair | Tussar | Faux Fur | Angora
rare: Vicuna | Lyocell | Charmeuse | Banarasi | Cupro | Eri Silk | Modal | Shantung | Dupioni | Paithani | Muga Silk | Loden | Patola | Melton | Boucle | Mysore Silk | Baluchari
`;
export default tiers;
