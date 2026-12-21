import { defineDay } from "@/data/puzzles/build";
import seeds from "@/data/seeds/theme-sky";

const themeSky = defineDay({
  slug: "theme-sky",
  theme: "Night Sky",
  seeds,
  prompts: [
    {
      kind: "connection",
      text: "Name something that glows but isn't hot.",
      notes:
        "Something that gives off its own light while staying cool to the touch: fireflies, glow sticks, LEDs, phone screens, glow-in-the-dark stickers, the Moon as seen from Earth. Things that glow because they are hot (fire, embers, a light bulb's filament, the Sun, lava, a toaster) don't count, and neither do things that only reflect light (a mirror, a cat's eyes).",
    },
    {
      kind: "connection",
      text: "Name something hot that isn't on fire and isn't food.",
      notes:
        "Something that is usually hot when it's doing its job, without burning and without being food or drink: radiators, irons, kettles' steam, the Sun, lava, hot water bottles, saunas. Food and drink (soup, tea, chillies) don't count, nor flames or things that are burning, nor \"hot\" in any other sense (a hot topic, spicy, attractive).",
    },
    {
      kind: "connection",
      text: "Name something people have sent into space.",
      notes:
        "Something people have actually launched into space: spacecraft, satellites, probes, rovers, animals, people, and well-known objects that went up (a car, a golf ball, a plant). Things only planned or fictional don't count.",
    },
    {
      kind: "connection",
      text: "Name something with a tail that isn't an animal.",
      notes:
        'A thing that is not an animal but has a part ordinarily called its tail: comets, kites, aeroplanes, coats (tailcoats), shirts (shirt tails), musical notes. Animals don\'t count, and neither does "tails" as the side of a coin.',
    },
    {
      kind: "trait",
      text: "Name an animal that's mostly awake at night.",
      notes:
        "An animal that is mainly active at night (nocturnal): owls, bats, hedgehogs, foxes, moths, many cats and geckos. Animals active mainly at dawn and dusk can count if they're well known as night animals. Animals mainly awake by day don't count.",
    },
    {
      kind: "two-way",
      text: "Name something in the sky that isn't alive and wasn't made by people.",
      notes:
        "Something seen or found in the sky that is neither living nor man-made: the Sun, Moon, stars, planets, clouds, rain, rainbows, lightning, comets, meteors. Birds, insects, planes, satellites, kites and balloons don't count.",
    },
    {
      kind: "two-way",
      text: "Name a flying animal that isn't a bird.",
      notes:
        "An animal that can fly or glide through the air and is not a bird: bats, insects that fly, flying fish, flying squirrels, flying lizards. Birds of every kind don't count. Extinct flying reptiles (pterosaurs) count.",
    },
  ],
});

export default themeSky;
