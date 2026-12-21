import { defineDay } from "@/data/puzzles/build";
import seeds from "@/data/seeds/theme-sky";

const themeSky = defineDay({
  slug: "theme-sky",
  theme: "Night Sky",
  seeds,
  prompts: [
    {
      kind: "connection",
      text: "Name something in a house that glows in the dark.",
      notes:
        "An object in a home that gives off light in the dark: lamps, night lights, phone and TV screens, glow-in-the-dark stickers, candles, fairy lights, alarm clocks, standby lights, nightlights in plugs.",
    },
    {
      kind: "connection",
      text: "Name something in a house that gets hot.",
      notes:
        "Something found in a home that gets hot when it's used: ovens, kettles, irons, radiators, toasters, hair dryers, light bulbs, hot water bottles, laptops, fires.",
    },
    {
      kind: "connection",
      text: "Name something people have sent into space.",
      notes:
        "Something people have actually launched into space: spacecraft, satellites, probes, rovers, animals, people, and well-known objects that went up (a car, a golf ball, a plant). Things only planned or fictional don't count.",
    },
    {
      kind: "trait",
      text: "Name a thing with a tail that isn't an animal.",
      notes:
        "A thing that is not an animal but has a part called its tail: comets, kites, aeroplanes, tailcoats, shirts (shirt tails), ponytails, rockets, musical notes, helicopters.",
    },
    {
      kind: "trait",
      text: "Name an animal that's mostly awake at night.",
      notes:
        "An animal that is mainly active at night (nocturnal): owls, bats, hedgehogs, foxes, moths, many cats and geckos. Animals active mainly at dawn and dusk can count if they're well known as night animals. Animals mainly awake by day don't count.",
    },
    {
      kind: "two-way",
      text: "Name something you can see in the night sky.",
      notes:
        "Something people can see in the sky at night: the Moon, stars, planets, satellites, aeroplanes, clouds, shooting stars, the Milky Way, bats, the aurora, fireworks.",
    },
    {
      kind: "two-way",
      text: "Name an animal that can fly.",
      notes:
        "An animal that can fly or glide: birds of any kind that fly, bats, insects that fly, flying fish, flying squirrels. Animals that can't fly (penguins, ostriches) don't count.",
    },
  ],
});

export default themeSky;
