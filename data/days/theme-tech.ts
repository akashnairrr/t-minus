import { defineDay } from "@/data/puzzles/build";
import seeds from "@/data/seeds/theme-tech";

const themeTech = defineDay({
  slug: "theme-tech",
  theme: "Plugged In",
  seeds,
  prompts: [
    {
      kind: "connection",
      text: "Name something with a screen that isn't a phone, a TV or a computer.",
      notes:
        "A device or object with a built-in screen that isn't a phone, a television or a computer (laptops and desktops count as computers, so they don't count): a tablet counts, as do e-readers, smartwatches, cameras, cash machines, sat navs, microwaves with displays, game consoles with screens, car dashboards.",
    },
    {
      kind: "connection",
      text: "Name something you plug in that doesn't have a screen.",
      notes:
        "Something people plug into a socket or a port that has no screen: a kettle, a toaster, a lamp, a hairdryer, a vacuum cleaner, a fan, a heater, an iron, a charger, a speaker, headphones, a blender, a fridge without a display.",
    },
    {
      kind: "connection",
      text: "Name something people did before smartphones.",
      notes:
        "Something people commonly did or used before smartphones that phones now do for most people: write letters, use maps, read newspapers, use alarm clocks, phone boxes, cameras with film, phone books, calculators, encyclopaedias, Walkmans, pagers, diaries.",
    },
    {
      kind: "connection",
      text: "Name something a robot can do that people do too.",
      notes:
        "An action real robots commonly do that people also do: walk, talk, build cars, vacuum floors, play chess, cook, carry things, weld, paint, sort parcels, perform surgery (assisted), dance, mow lawns, answer questions.",
    },
    {
      kind: "connection",
      text: "Name something that runs on batteries that isn't a phone.",
      notes:
        "Something that usually runs on batteries, disposable or rechargeable, other than mobile phones: remote controls, torches, toys, watches, laptops, smoke alarms, electric toothbrushes, hearing aids, game controllers, cameras, electric cars, clocks.",
    },
    {
      kind: "two-way",
      text: "Name a famous tech company.",
      notes:
        "A well-known company mainly known for technology, from any country: Apple, Google, Microsoft, Samsung, Amazon, Meta, Sony, Nvidia, Intel, IBM, Tesla, Netflix, Tencent, Infosys, Huawei. Companies not mainly in tech don't count.",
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
