import { defineDay } from "@/data/puzzles/build";
import seeds from "@/data/seeds/theme-tech";

const themeTech = defineDay({
  slug: "theme-tech",
  theme: "Plugged In",
  seeds,
  prompts: [
    {
      kind: "connection",
      text: "Name something with a screen that isn't a phone.",
      notes:
        "A device with a screen, other than a mobile phone: TVs, computers, laptops, tablets, smartwatches, cash machines, sat navs, games consoles, e-readers, microwaves, cameras.",
    },
    {
      kind: "connection",
      text: "Name something you plug in that doesn't have a screen.",
      notes:
        "Something people plug into a socket or a port that has no screen: a kettle, a toaster, a lamp, a hairdryer, a vacuum cleaner, a fan, a heater, an iron, a charger, a speaker, headphones, a blender, a fridge without a display.",
    },
    {
      kind: "connection",
      text: "Name something a smartphone has replaced.",
      notes:
        "Something people commonly used before smartphones that a phone now does for most people: letters, maps, newspapers, alarm clocks, phone boxes, cameras, phone books, calculators, encyclopaedias, Walkmans, diaries.",
    },
    {
      kind: "connection",
      text: "Name something a robot can do.",
      notes:
        "An action real robots commonly do: walk, talk, build cars, vacuum floors, play chess, cook, carry things, weld, paint, sort parcels, help in surgery, dance, mow lawns, answer questions.",
    },
    {
      kind: "connection",
      text: "Name something that runs on batteries.",
      notes:
        "Something that usually runs on batteries: phones, remote controls, torches, watches, toys, laptops, electric cars, smoke alarms, hearing aids, clocks, cameras.",
    },
    {
      kind: "two-way",
      text: "Name a famous tech company.",
      notes:
        "A well-known company mainly known for technology, from any country: Apple, Google, Microsoft, Samsung, Amazon, Meta, Sony, Nvidia, Intel, IBM, Tesla, Netflix, Tencent, Infosys, Huawei, SAP, Mercado Libre, Flipkart. Companies not mainly in tech don't count.",
    },
    {
      kind: "two-way",
      text: "Name something you can do online.",
      notes:
        "Something people commonly do on the internet: shop, bank, email, watch videos, play games, video call, read the news, book tickets, learn, chat, stream music, order food, search, post on social media, work.",
    },
  ],
});

export default themeTech;
