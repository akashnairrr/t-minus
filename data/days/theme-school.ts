import { defineDay } from "@/data/puzzles/build";
import seeds from "@/data/seeds/theme-school";

const themeSchool = defineDay({
  slug: "theme-school",
  theme: "Back to School",
  seeds,
  prompts: [
    {
      kind: "connection",
      text: "Name something in a classroom that isn't a desk or a chair.",
      notes:
        "Something commonly found in a classroom other than desks, tables and chairs: a whiteboard, a blackboard, books, a clock, a projector, posters, pencils, a bin, windows, a teacher, a globe, a computer, a map, scissors.",
    },
    {
      kind: "trait",
      text: "Name a school subject that isn't maths or English.",
      notes:
        "A subject commonly taught in schools somewhere in the world, other than maths and English (or a first-language subject): science, history, geography, art, music, PE, French, biology, chemistry, physics, computing, drama, Spanish, religious education.",
    },
    {
      kind: "connection",
      text: "Name something in a pencil case that isn't a pen or a pencil.",
      notes:
        "Something commonly kept in a pencil case other than pens and pencils of any kind (felt-tips, coloured pencils and highlighters count as pens or pencils, so they don't count): a rubber, a sharpener, a ruler, a compass, a protractor, glue, scissors, a calculator, sticky notes, paper clips.",
    },
    {
      kind: "connection",
      text: "Name something you'd do at school that isn't a lesson.",
      notes:
        "Something pupils commonly do at school outside lessons: lunch, break time, assembly, sports day, school trips, homework club, detention, playing in the playground, exams, clubs, a school play, a fire drill, registration.",
    },
    {
      kind: "connection",
      text: "Name something you'd find in a school bag that isn't a book.",
      notes:
        "Something commonly carried in a school bag other than books of any kind (textbooks, exercise books, notebooks count as books): a pencil case, a lunchbox, a water bottle, a PE kit, a calculator, keys, a phone, a coat, homework sheets, a ruler, snacks, money.",
    },
    {
      kind: "two-way",
      text: "Name a job at a school that isn't a teacher.",
      notes:
        "A job done by someone at a school other than teaching a class (teachers of every subject don't count): head teacher, caretaker, cook, receptionist, nurse, lollipop lady, cleaner, teaching assistant, librarian, bus driver, counsellor.",
    },
    {
      kind: "two-way",
      text: "Name something a pupil might lose at school.",
      notes:
        "Something pupils commonly lose at school: a jumper, a coat, a pencil, a water bottle, a lunchbox, a PE kit, homework, a rubber, a tooth, a library book, a hat, gloves, keys, a calculator.",
    },
  ],
});

export default themeSchool;
