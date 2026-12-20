import { defineCategory } from "./build";
import tiers from "../tiers/human-body";

// Tags: bn = bone, sk = skull bone, ba = arm or hand bone, cp = carpal, bl = leg or foot bone,
// ts = tarsal, or = organ, pr = organ that comes in a pair, dg = digestive system, gt = part of
// the digestive tract, en = endocrine system, gl = gland, mu = muscle, ma = arm or shoulder,
// ml = leg or hip, mf = face or jaw, ex = outside of the body, fc = part of the face
const data = `
# Bones
@ bn
sk: Frontal Bone
sk: Parietal Bone
sk: Temporal Bone
sk: Occipital Bone
sk: Sphenoid | Sphenoid Bone
sk: Ethmoid | Ethmoid Bone
sk: Mandible | Jawbone | Lower Jaw
sk: Maxilla | Upper Jaw
sk: Zygomatic Bone | Cheekbone
sk: Nasal Bone
sk: Lacrimal Bone
sk: Palatine Bone
sk: Vomer
Skull | Cranium
Malleus | Hammer
Incus | Anvil
Stapes | Stirrup
Hyoid | Hyoid Bone
Clavicle | Collarbone
Scapula | Shoulder Blade
Sternum | Breastbone
Rib | Ribs | Ribcage
Vertebra | Vertebrae | Spine | Backbone
Sacrum
Coccyx | Tailbone
Pelvis | Hip Bone | Ilium
Phalanges | Phalanx
@ bn ba
Humerus
Radius
Ulna
Metacarpals | Metacarpal
Carpals | Carpal
cp: Scaphoid
cp: Lunate
cp: Triquetrum
cp: Pisiform
cp: Trapezium
cp: Trapezoid
cp: Capitate
cp: Hamate
@ bn bl
Femur | Thigh Bone
Patella | Kneecap
Tibia | Shinbone | Shin Bone
Fibula
Metatarsals | Metatarsal
Tarsals | Tarsal
ts: Talus | Ankle Bone
ts: Calcaneus | Heel Bone
ts: Navicular
ts: Cuboid
ts: Medial Cuneiform
ts: Intermediate Cuneiform
ts: Lateral Cuneiform
@
# Organs
@ or
Heart
Brain
pr: Lungs | Lung
pr: Kidneys | Kidney
dg: Liver
dg gt: Stomach
dg gt: Small Intestine
dg gt: Large Intestine | Colon | Bowel
dg gt: Esophagus | Oesophagus | Gullet
dg gt: Duodenum
dg gt: Rectum
dg en gl: Pancreas
dg: Gallbladder
dg: Appendix
Spleen
Bladder | Urinary Bladder
Skin
Uterus | Womb
pr en: Ovaries | Ovary
pr en: Testes | Testicles | Testis
gl: Prostate
en gl: Thymus
en gl: Thyroid | Thyroid Gland
en gl pr: Adrenal Glands | Adrenal Gland | Adrenals
en gl: Pituitary Gland | Pituitary
en gl: Pineal Gland | Pineal
en gl: Parathyroid Glands | Parathyroid
en: Hypothalamus
pr ex: Eyes | Eye
pr ex: Ears | Ear
dg: Tongue
@
dg gt: Pharynx | Throat
dg gt: Jejunum
dg gt: Ileum
dg gt: Cecum | Caecum
dg gt: Anus
dg gl: Salivary Glands | Salivary Gland
gl: Sweat Glands | Sweat Gland
gl: Tear Glands | Lacrimal Gland | Tear Gland
gl: Mammary Glands | Mammary Gland
pr: Tonsils | Tonsil
# Muscles
@ mu
ma: Biceps | Bicep | Biceps Brachii
ma: Triceps | Tricep
ma: Deltoid | Delts | Deltoids
ma: Brachioradialis
ma: Brachialis
ma: Supraspinatus
ma: Infraspinatus
ma: Teres Major
ma: Teres Minor
ma: Subscapularis
Pectoralis Major | Pecs | Pectorals
Latissimus Dorsi | Lats
Trapezius | Traps
Rhomboids | Rhomboid
Serratus Anterior
Erector Spinae
Abdominals | Abs | Rectus Abdominis | Six-pack
Obliques
Diaphragm
Psoas | Iliopsoas | Hip Flexors
ml: Gluteus Maximus | Glutes
ml: Quadriceps | Quads
ml: Rectus Femoris
ml: Vastus Lateralis
ml: Hamstrings | Hamstring
ml: Gastrocnemius | Calf Muscle
ml: Soleus
ml: Sartorius
ml: Tibialis Anterior
ml: Adductors | Adductor
mf: Masseter
mf: Temporalis
mf: Buccinator
mf: Orbicularis Oculi
mf: Orbicularis Oris
mf: Frontalis
mf: Zygomaticus Major | Zygomaticus
Sternocleidomastoid
Platysma
# Outside of the body
@ ex
Head
Neck
Shoulder
Arm
Elbow
Wrist
Hand
Palm
Finger
Thumb
Knuckle
Fingernail | Nail
Chest
Back
Waist
Hip
Navel | Belly Button
Armpit
Thigh
Knee
Shin
Calf
Ankle
Heel
Foot
Toe
fc: Nose
fc: Nostril
fc: Mouth
fc: Lips | Lip
fc: Chin
fc: Cheek
fc: Forehead
fc: Eyebrow
fc: Eyelash
fc: Eyelid
fc: Jaw
fc: Temple
Hair
@
`;

export const humanBody = defineCategory({
  slug: "human-body",
  name: "Human Body",
  data,
  tiers,
  sets: [
    [
      ["*", "Name a part of the human body."],
      ["-ex", "Name a part of the body you can't see from the outside."],
      ["bn", "Name a bone."],
      ["bn,mu", "Name a bone or a muscle."],
      ["-mu -bn", "Name a part of the body that isn't a bone or a muscle."],
      ["pr", "Name an organ that comes in pairs (like the lungs)."],
      ["fc", "Name a part of the face (like the chin)."],
    ],
    [
      ["*", "Name a part of the human body."],
      ["ex", "Name a part of the body you can see from the outside."],
      ["or,gl", "Name an organ or a gland."],
      ["-bn", "Name a part of the body that isn't a bone."],
      ["or", "Name an organ."],
      ["gt", "Name a part of the digestive tract (the tube food passes through)."],
      ["gl", "Name a gland (like the thyroid)."],
    ],
    [
      ["*", "Name a part of the human body."],
      ["mu", "Name a muscle."],
      ["-ex", "Name a part of the body you can't see from the outside."],
      ["bn,mu", "Name a bone or a muscle."],
      ["ex", "Name a part of the body you can see from the outside."],
      ["ma", "Name a muscle of the arm or shoulder."],
      ["bl", "Name a bone in the leg or foot (like the femur)."],
    ],
  ],
});
