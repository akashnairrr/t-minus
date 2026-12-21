import { defineDay } from "@/data/puzzles/build";
import seeds from "@/data/seeds/theme-space";

const themeSpace = defineDay({
  slug: "theme-space",
  theme: "Outer Space",
  seeds,
  prompts: [
    {
      kind: "trait",
      text: "Name a planet or moon that isn't Earth or our Moon.",
      notes:
        "A planet or moon in our solar system, or a famous one beyond it, other than Earth and Earth's Moon: Mars, Jupiter, Saturn, Venus, Mercury, Neptune, Uranus, Pluto (a dwarf planet; count), Titan, Europa, Io, Ganymede, Phobos.",
    },
    {
      kind: "connection",
      text: "Name something an astronaut takes into space that isn't food.",
      notes:
        "Something astronauts take or use in space that isn't food or drink: a spacesuit, a helmet, oxygen, a camera, a toothbrush, a laptop, tools, a sleeping bag, photos of family. Food and drink don't count.",
    },
    {
      kind: "connection",
      text: "Name something in the sky at night that isn't a star.",
      notes:
        "Something seen in the night sky that isn't a star: the Moon, planets, satellites, planes, the International Space Station, meteors, comets, clouds, bats, the aurora. Stars of any kind, including the Sun and named stars, don't count.",
    },
    {
      kind: "connection",
      text: "Name something round in space.",
      notes:
        "Something in space that is round or roughly round: planets, moons, stars, the Sun, black holes, craters, Saturn's rings, spiral galaxies. Things in space that aren't round (most asteroids, comets' tails, rockets) don't count.",
    },
    {
      kind: "trait",
      text: "Name a famous space mission or spacecraft.",
      notes:
        "A well-known space mission, programme or spacecraft, crewed or not: Apollo 11, Sputnik, Voyager, the Space Shuttle, the Hubble telescope, Chandrayaan, the ISS, Curiosity, Vostok, SpaceX Dragon. Fictional ships (the Enterprise) don't count.",
    },
    {
      kind: "two-way",
      text: "Name something you'd see in a space film.",
      notes:
        "Something commonly seen in films set in space: spaceships, aliens, robots, astronauts, lasers, planets, wormholes, space stations, explosions, control rooms, asteroids, black holes. Things rarely shown in space films don't count.",
    },
    {
      kind: "two-way",
      text: "Name something that orbits something else.",
      notes:
        "Something that travels in an orbit around something else: the Moon, the Earth (around the Sun), planets, satellites, the International Space Station, comets, asteroids, electrons (around a nucleus), moons. Things that don't orbit anything don't count.",
    },
  ],
});

export default themeSpace;
