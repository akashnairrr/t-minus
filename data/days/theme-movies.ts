import { defineDay } from "@/data/puzzles/build";
import seeds from "@/data/seeds/theme-movies";

const themeMovies = defineDay({
  slug: "theme-movies",
  theme: "Movie Night",
  seeds,
  prompts: [
    {
      kind: "trait",
      text: "Name an animated film.",
      notes:
        "An animated film released in cinemas or on streaming, from any studio: Frozen, Toy Story, The Lion King, Shrek, Spirited Away, Finding Nemo, Kung Fu Panda, Moana, Despicable Me.",
    },
    {
      kind: "connection",
      text: "Name something you'd eat at the cinema that isn't popcorn.",
      notes:
        "A snack or food commonly eaten at the cinema, other than popcorn: nachos, hot dogs, sweets, chocolate, ice cream, crisps, pick and mix, pretzels, samosas. Drinks don't count.",
    },
    {
      kind: "trait",
      text: "Name a film that has a sequel.",
      notes:
        "A well-known film that was followed by at least one sequel: Toy Story, Star Wars, Jurassic Park, Shrek, The Godfather, Back to the Future, Frozen, Harry Potter films, Home Alone, Rocky, Terminator, Finding Nemo, Avatar, Baahubali.",
    },
    {
      kind: "trait",
      text: "Name a job on a film set that isn't actor.",
      notes:
        "A job done on a film set, other than acting: director, camera operator, make-up artist, stunt performer, sound engineer, runner, producer, costume designer, set designer, lighting technician.",
    },
    {
      kind: "trait",
      text: "Name a famous film villain.",
      notes:
        "A well-known villain from a film: Darth Vader, the Joker, Voldemort, Thanos, Scar, Hannibal Lecter, Cruella de Vil, the Wicked Witch of the West, Gabbar Singh, Ursula, Jafar, Captain Hook, Maleficent, the Terminator.",
    },
    {
      kind: "two-way",
      text: "Name something you'd find in a cinema.",
      notes:
        "Something commonly found in a cinema: a screen, seats, popcorn, a ticket desk, posters, projectors, speakers, cup holders, toilets, exit signs, snack counters, 3D glasses.",
    },
    {
      kind: "two-way",
      text: "Name a film that's set in space.",
      notes:
        "A well-known film set partly or mostly in space: Star Wars, Gravity, Interstellar, Alien, The Martian, Apollo 13, 2001: A Space Odyssey, Guardians of the Galaxy, Wall-E, Star Trek, Avatar, Dune, Lightyear.",
    },
  ],
});

export default themeMovies;
