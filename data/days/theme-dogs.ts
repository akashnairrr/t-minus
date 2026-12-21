import { defineDay } from "@/data/puzzles/build";
import seeds from "@/data/seeds/theme-dogs";

const themeDogs = defineDay({
  slug: "theme-dogs",
  theme: "Dog Days",
  seeds,
  prompts: [
    {
      kind: "trait",
      text: "Name a dog breed that isn't a terrier.",
      notes:
        "A recognised breed of dog that isn't any kind of terrier (every breed with terrier in its name, and those known as terriers, is turned down): Labrador, poodle, beagle, husky, spaniels, dachshund, pug, bulldog.",
    },
    {
      kind: "connection",
      text: "Name something a dog does that people do too.",
      notes:
        "An action dogs ordinarily do that people do too, in a plain literal sense: sleep, eat, run, swim, dream, yawn, sneeze, snore, play, sit. Things only dogs do (bark, wag a tail, howl at sirens) don't count.",
    },
    {
      kind: "connection",
      text: "Name something a dog might chew.",
      notes:
        "Something dogs commonly chew: bones, toys, sticks, shoes, slippers, balls, furniture, socks, rawhide chews, remote controls, cushions.",
    },
    {
      kind: "trait",
      text: "Name an animal people keep as a pet.",
      notes:
        "An animal commonly kept as a pet: dogs, cats, rabbits, hamsters, goldfish, parrots, guinea pigs, horses, chickens, tortoises, snakes, mice.",
    },
    {
      kind: "connection",
      text: "Name something you need to look after a dog that isn't food.",
      notes:
        "Something people need or commonly buy to look after a dog that isn't dog food or treats: a lead, a collar, a bowl, a bed, a brush, poo bags, a vet, a crate, a coat. Food and treats don't count.",
    },
    {
      kind: "two-way",
      text: "Name a famous dog.",
      notes:
        "A famous dog, real or from a film, show, book or cartoon: Lassie, Snoopy, Scooby-Doo, Laika, Hachiko, Pluto, Toto, Beethoven, Gromit, Bluey, Odie, Clifford, Lady and the Tramp.",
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
