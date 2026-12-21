import { defineDay } from "@/data/puzzles/build";
import seeds from "@/data/seeds/theme-school";

const themeSchool = defineDay({
  slug: "theme-school",
  theme: "Back to School",
  seeds,
  prompts: [
    {
      kind: "connection",
      text: "Name something in a classroom.",
      notes:
        "Something commonly found in a classroom: desks, chairs, a whiteboard, a clock, books, posters, a projector, a bin, a globe, pencils, a teacher's desk, a window.",
    },
    {
      kind: "trait",
      text: "Name a school subject that isn't maths.",
      notes:
        "A subject commonly taught at school, other than maths: English, science, history, geography, art, music, PE, French, computing, religious studies, drama, biology.",
    },
    {
      kind: "connection",
      text: "Name something in a pencil case.",
      notes:
        "Something commonly kept in a pencil case: pens, pencils, a rubber, a sharpener, a ruler, crayons, felt tips, a compass, a glue stick, highlighters.",
    },
    {
      kind: "connection",
      text: "Name something you'd do at school that isn't a lesson.",
      notes:
        "Something pupils commonly do at school outside lessons: lunch, break time, assembly, sports day, school trips, homework club, detention, playing in the playground, exams, clubs, a school play, a fire drill, registration.",
    },
    {
      kind: "connection",
      text: "Name something you'd find in a school bag.",
      notes:
        "Something commonly carried in a school bag: books, a pencil case, a lunch box, a water bottle, homework, a PE kit, a calculator, a planner, keys, a phone.",
    },
    {
      kind: "two-way",
      text: "Name a job at a school.",
      notes:
        "A job done at a school: teacher, head teacher, caretaker, cook, receptionist, teaching assistant, nurse, librarian, lollipop lady, bus driver, cleaner.",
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
