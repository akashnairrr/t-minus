import { defineDay } from "@/data/puzzles/build";
import seeds from "@/data/seeds/theme-movies";

const themeMovies = defineDay({
  slug: "theme-movies",
  theme: "Movie Night",
  seeds,
  prompts: [
    {
      kind: "trait",
      text: "Name an animated film that isn't made by Disney or Pixar.",
      notes:
        "A well-known animated film from any studio other than Disney and Pixar (every Disney and Pixar film is turned down): Shrek, Spirited Away, Kung Fu Panda, Despicable Me, Madagascar, Ice Age, How to Train Your Dragon, My Neighbour Totoro, Wallace and Gromit films, Spider-Man: Into the Spider-Verse, Coraline, Your Name.",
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
      text: "Name a job on a film set that isn't actor or director.",
      notes:
        "A job people do when a film is being made, other than acting and directing: camera operator, make-up artist, stunt double, producer, writer, costume designer, sound engineer, editor, lighting technician, set designer, runner, caterer.",
    },
    {
      kind: "trait",
      text: "Name a famous film villain.",
      notes:
        "A well-known villain from a film: Darth Vader, the Joker, Voldemort, Thanos, Scar, Hannibal Lecter, Cruella de Vil, the Wicked Witch of the West, Gabbar Singh, Ursula, Jafar, Captain Hook, Maleficent, the Terminator.",
    },
    {
      kind: "two-way",
      text: "Name something you'd find in a cinema that isn't a screen.",
      notes:
        "Something commonly found in a cinema other than the screen: seats, popcorn, a projector, speakers, a ticket office, trailers, aisles, cup holders, exit signs, an usher, carpets, posters, 3D glasses, a snack bar.",
    },
    {
      kind: "two-way",
      text: "Name a film that's set in space.",
      notes:
        "A well-known film mostly set in outer space: Star Wars, Gravity, Interstellar, Alien, The Martian, Apollo 13, 2001: A Space Odyssey, Guardians of the Galaxy, Wall-E, Star Trek, Avatar, Dune, Lightyear.",
    },
  ],
});

export default themeMovies;
