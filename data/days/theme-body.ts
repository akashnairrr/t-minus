import { defineDay } from "@/data/puzzles/build";
import seeds from "@/data/seeds/theme-body";

const themeBody = defineDay({
  slug: "theme-body",
  theme: "Body Parts",
  seeds,
  prompts: [
    {
      kind: "trait",
      text: "Name a part of the body that comes in pairs.",
      notes:
        "A part of the human body that people usually have two of: eyes, ears, hands, feet, arms, legs, lungs, kidneys, knees, elbows, eyebrows, shoulders, ankles, hips. Parts people have one of, or many of, don't count.",
    },
    {
      kind: "trait",
      text: "Name a part of the body that's inside you.",
      notes:
        "A part of the human body that is inside it and can't be seen from outside: the heart, brain, lungs, stomach, liver, kidneys, bones, blood, muscles, intestines, bladder, appendix. Parts on the outside (skin, hair, nails, eyes) don't count.",
    },
    {
      kind: "connection",
      text: "Name something on your face that isn't your eyes, nose or mouth.",
      notes:
        "A part of or feature of the face other than the eyes, nose and mouth (and their parts, like eyelids, nostrils and lips, which count as them): eyebrows, cheeks, chin, forehead, freckles, dimples, a beard, a moustache, wrinkles, temples, jaw, eyelashes.",
    },
    {
      kind: "connection",
      text: "Name something you do with your hands that isn't writing.",
      notes:
        "An action people commonly do with their hands, other than writing: clapping, waving, typing, cooking, drawing, knitting, shaking hands, pointing, catching, throwing, painting, playing piano, sign language.",
    },
    {
      kind: "connection",
      text: "Name something that grows on your body.",
      notes:
        "Something that grows on or out of the human body: hair, nails, a beard, eyelashes, eyebrows, teeth, warts, moles, freckles, skin, spots, calluses, bunions. Things that don't grow (tattoos, jewellery, clothes) don't count.",
    },
    {
      kind: "two-way",
      text: "Name something you use to clean your body.",
      notes:
        "Something people use to clean their body or a part of it: soap, shampoo, a toothbrush, toothpaste, a flannel, a sponge, a shower, a towel, floss, mouthwash, wet wipes, cotton buds, nail brushes.",
    },
    {
      kind: "two-way",
      text: "Name a part of the body that bends.",
      notes:
        "A part of the body that bends or has a joint that bends: knees, elbows, fingers, toes, the back, the neck, wrists, ankles, hips, the spine, the waist, thumbs. Parts that don't bend (the skull, nails, teeth) don't count.",
    },
  ],
});

export default themeBody;
