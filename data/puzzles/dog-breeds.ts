import { defineCategory } from "./build";
import tiers from "../tiers/dog-breeds";

// Tags (American Kennel Club groups): sp = sporting, ho = hound, wk = working, hd = herding,
// ty = toy, ns = non-sporting, te = terrier group. Others: rt = retriever, sn = spaniel (sporting),
// ps = pointer or setter, sh = sighthound, sx = scent hound, ms = mastiff type,
// sd = "Shepherd" or "Sheepdog" in its name, tn = "Terrier" in its name,
// de = from Germany, ct = from China or Tibet, jp = from Japan, sc = from Scotland
const data = `
# Sporting group
@ sp
rt: Labrador Retriever | Labrador | Lab
rt sc: Golden Retriever | Golden
rt: Chesapeake Bay Retriever | Chessie
rt: Flat-Coated Retriever
rt: Curly-Coated Retriever
rt: Nova Scotia Duck Tolling Retriever | Toller
sn: Cocker Spaniel | American Cocker Spaniel
sn: English Cocker Spaniel
sn: English Springer Spaniel | Springer Spaniel
sn: Welsh Springer Spaniel
sn: Clumber Spaniel
sn: Sussex Spaniel
sn: Field Spaniel
sn: Irish Water Spaniel
sn: American Water Spaniel
sn: Boykin Spaniel
ps: Brittany | Brittany Spaniel
ps de: German Shorthaired Pointer
ps de: German Wirehaired Pointer
ps: Pointer | English Pointer
ps de: Weimaraner
ps: Vizsla | Hungarian Vizsla
ps: Irish Setter | Red Setter
ps: English Setter
ps sc: Gordon Setter
ps: Irish Red and White Setter
ps: Spinone Italiano | Italian Spinone
ps: Wirehaired Pointing Griffon
Lagotto Romagnolo
# Hound group
@ ho
sh: Greyhound
sh: Whippet
sh: Saluki
sh: Afghan Hound
sh: Borzoi
sh: Irish Wolfhound
sh sc: Scottish Deerhound | Deerhound
sh: Italian Greyhound
sh: Sloughi
sh: Azawakh
sh: Ibizan Hound
sh: Pharaoh Hound
sh: Basenji
Rhodesian Ridgeback
sx: Beagle
sx: Basset Hound | Basset
sx: Bloodhound
sx de: Dachshund | Sausage Dog | Wiener Dog
sx: English Foxhound
sx: American Foxhound
sx: Black and Tan Coonhound
sx: Bluetick Coonhound
sx: Redbone Coonhound
sx: Treeing Walker Coonhound
sx: Harrier
sx: Otterhound
sx: Plott Hound | Plott
sx: Petit Basset Griffon Vendeen | PBGV
sx: Grand Basset Griffon Vendeen
Norwegian Elkhound | Elkhound
# Working group
@ wk
Siberian Husky | Husky
Alaskan Malamute | Malamute
de: Rottweiler | Rottie
de: Doberman Pinscher | Doberman | Dobermann
de: Boxer
de ms: Great Dane
Bernese Mountain Dog | Bernese
ms: Saint Bernard | St Bernard
Newfoundland | Newfie
ms: Mastiff | English Mastiff
ms: Bullmastiff
ms: Cane Corso
jp: Akita | Akita Inu
Samoyed
Great Pyrenees | Pyrenean Mountain Dog
Portuguese Water Dog
de: Giant Schnauzer
de: Standard Schnauzer
de: Leonberger
ms ct: Tibetan Mastiff
ms: Neapolitan Mastiff
ms: Dogue de Bordeaux | French Mastiff
sd: Anatolian Shepherd | Kangal
Greater Swiss Mountain Dog
Komondor
Kuvasz
Chinook
Black Russian Terrier
ms: Boerboel
jp ms: Tosa | Tosa Inu
# Herding group
@ hd
de sd: German Shepherd | Alsatian | GSD
sc: Border Collie
sd: Australian Shepherd | Aussie
sc: Rough Collie | Collie | Lassie Dog
sc sd: Shetland Sheepdog | Sheltie
Pembroke Welsh Corgi | Corgi
Cardigan Welsh Corgi
Belgian Malinois | Malinois
Belgian Tervuren
sd: Belgian Sheepdog | Groenendael
sd: Old English Sheepdog
Australian Cattle Dog | Blue Heeler | Heeler
sc: Bearded Collie
Briard
Puli
Bouvier des Flandres
sd: Icelandic Sheepdog
sd: Miniature American Shepherd
Canaan Dog
Entlebucher Mountain Dog
sd: Pyrenean Shepherd
sd: Polish Lowland Sheepdog
Swedish Vallhund
Norwegian Buhund
sd: Dutch Shepherd
# Toy group
@ ty
Chihuahua
de: Pomeranian
tn: Yorkshire Terrier | Yorkie
Maltese
ct: Shih Tzu
ct: Pug
Papillon
Cavalier King Charles Spaniel | Cavalier
ct: Pekingese
Havanese
de: Miniature Pinscher | Min Pin
ct: Chinese Crested
Brussels Griffon
jp: Japanese Chin
de: Affenpinscher
tn: Toy Fox Terrier
tn: Silky Terrier | Australian Silky Terrier
English Toy Spaniel | King Charles Spaniel
tn: Biewer Terrier
# Non-sporting group
@ ns
Bulldog | English Bulldog | British Bulldog
French Bulldog | Frenchie
Poodle | Standard Poodle | Toy Poodle | Miniature Poodle
Dalmatian
tn: Boston Terrier
ct: Chow Chow | Chow
ct: Shar Pei | Chinese Shar-Pei
jp: Shiba Inu | Shiba
Bichon Frise | Bichon
ct: Lhasa Apso
de: Keeshond
Schipperke
ct tn: Tibetan Terrier
ct: Tibetan Spaniel
American Eskimo Dog
Finnish Spitz
Lowchen
Coton de Tulear
Xoloitzcuintli | Xolo | Mexican Hairless Dog
# Terrier group
@ te tn
Jack Russell Terrier | Jack Russell | Russell Terrier
Parson Russell Terrier
Airedale Terrier | Airedale
Bull Terrier
Staffordshire Bull Terrier | Staffy | Staffie
American Staffordshire Terrier | AmStaff
sc: West Highland White Terrier | Westie
sc: Scottish Terrier | Scottie
sc: Cairn Terrier
Border Terrier
Fox Terrier | Smooth Fox Terrier | Wire Fox Terrier
Bedlington Terrier
Kerry Blue Terrier
Soft Coated Wheaten Terrier | Wheaten Terrier
Irish Terrier
Welsh Terrier
Norfolk Terrier
Norwich Terrier
sc: Skye Terrier
sc: Dandie Dinmont Terrier
Lakeland Terrier
Manchester Terrier
Rat Terrier
Sealyham Terrier
Australian Terrier
Cesky Terrier
Glen of Imaal Terrier
American Pit Bull Terrier | Pit Bull | Pitbull
@ te
de: Miniature Schnauzer
# Others
@
jp: Japanese Spitz
jp: Kishu Ken | Kishu
jp: Hokkaido | Hokkaido Inu
jp: Kai Ken
jp: Shikoku | Shikoku Ken
jp tn: Japanese Terrier
de: Eurasier
de: Hovawart
sd: Caucasian Shepherd Dog | Caucasian Ovcharka
sd: Central Asian Shepherd Dog | Alabai
Saarloos Wolfdog
Czechoslovakian Wolfdog
`;

export const dogBreeds = defineCategory({
  slug: "dog-breeds",
  name: "Dog Breeds",
  data,
  tiers,
  sets: [
    [
      ["*", "Name a dog breed."],
      ["sp,ho", "Name a gun dog or a hound (retrievers, spaniels, beagles...)."],
      ["ho", "Name a hound (a dog bred to hunt by sight or by smell)."],
      ["wk", "Name a guard, rescue or sled dog breed (like the Rottweiler or the Husky)."],
      ["de,sc,ct,jp", "Name a dog breed from Germany, Scotland, China or Japan."],
      ["rt,sn", "Name a retriever or a spaniel."],
      ["sx", "Name a hound that hunts by smell (like the Beagle or the Bloodhound)."],
    ],
    [
      ["*", "Name a dog breed."],
      ["wk,hd", "Name a working or herding dog (guard dogs, sled dogs, sheepdogs...)."],
      ["tn", 'Name a breed with "Terrier" in its name.'],
      ["sp,te", "Name a gun dog (retrievers, spaniels, pointers, setters) or a terrier."],
      ["-de", "Name a dog breed that doesn't come from Germany."],
      ["sp", "Name a gun dog: a retriever, spaniel, pointer or setter."],
      ["hd", "Name a herding dog (sheepdogs, collies, corgis...)."],
    ],
    [
      ["*", "Name a dog breed."],
      ["ty,te", "Name a toy breed or a terrier."],
      ["hd,ho", "Name a herding dog or a hound."],
      ["sp,wk", "Name a gun dog (retrievers, spaniels...) or a guard, rescue or sled dog."],
      ["tn", 'Name a breed with "Terrier" in its name.'],
      ["sh", "Name a fast hound that hunts by sight (like the Greyhound)."],
      ["sd", 'Name a breed with "Shepherd" or "Sheepdog" in its name.'],
    ],
  ],
});
