import { defineDay } from "@/data/puzzles/build";
import seeds from "@/data/seeds/theme-dogs";

const themeDogs = defineDay({
  slug: "theme-dogs",
  theme: "Dog Days",
  seeds,
  prompts: [
    {
      kind: "trait",
      text: "Name a dog breed that isn't a terrier or a spaniel.",
      notes:
        "A recognised breed of dog that isn't any kind of terrier or spaniel (every breed with terrier or spaniel in its name, and those known as terriers or spaniels, is turned down): Labrador, poodle, beagle, husky, dachshund, pug. Crossbreeds with a common name (labradoodle, cockapoo) count only if they aren't terriers or spaniels.",
    },
    {
      kind: "connection",
      text: "Name something a dog does that people do too.",
      notes:
        "An action dogs ordinarily do that people do too, in a plain literal sense: sleep, eat, run, swim, dream, yawn, sneeze, snore, play, sit. Things only dogs do (bark, wag a tail, howl at sirens) don't count.",
    },
    {
      kind: "connection",
      text: "Name something a dog might chew that isn't a toy or food.",
      notes:
        "Something dogs commonly chew that isn't food, a treat or a dog toy: shoes, slippers, sticks, furniture, socks, cables, remote controls, homework. Bones, biscuits, chews sold as treats and toys made for dogs don't count.",
    },
    {
      kind: "trait",
      text: "Name an animal that lives with people that isn't a cat or a dog.",
      notes:
        "An animal commonly kept as a pet or living in or around homes with people, other than cats and dogs: rabbits, hamsters, goldfish, parrots, guinea pigs, horses, chickens, tortoises. Cats and dogs of any breed don't count, and neither do wild animals that only visit.",
    },
    {
      kind: "connection",
      text: "Name something you need to look after a dog that isn't food.",
      notes:
        "Something people need or commonly buy to look after a dog that isn't dog food or treats: a lead, a collar, a bowl, a bed, a brush, poo bags, a vet, a crate, a coat. Food and treats don't count.",
    },
    {
      kind: "two-way",
      text: "Name a famous dog that isn't a cartoon.",
      notes:
        "A famous dog, real or fictional, that isn't drawn: a real dog known worldwide (Laika, Hachiko, Balto), or a dog from a live-action film, TV show or book (Lassie, Beethoven, Toto, Hooch). Cartoon and animated dogs (Snoopy, Scooby-Doo, Pluto, Goofy) don't count, and neither do breeds.",
    },
    {
      kind: "two-way",
      text: "Name a dog that's small and has long hair.",
      notes:
        "A dog breed that is small (lap-sized, or about knee height at most) and usually has long hair: Yorkshire terrier, Shih Tzu, Maltese, Pomeranian, Pekingese, long-haired Chihuahua. Big dogs and short-haired breeds don't count.",
    },
  ],
});

export default themeDogs;
