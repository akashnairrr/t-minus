import type { Category } from "./build";
import themeGarden from "@/data/days/theme-garden";
import themeHouse from "@/data/days/theme-house";
import themeKitchen from "@/data/days/theme-kitchen";
import themeMoving from "@/data/days/theme-moving";
import themeParty from "@/data/days/theme-party";
import themeSky from "@/data/days/theme-sky";
import themeTown from "@/data/days/theme-town";
import themeWild from "@/data/days/theme-wild";

/**
 * Theme days: since the 24 Dec 2026 restart, every daily puzzle is one. Each has seven open
 * prompts on one theme, every one scored by rarity, and its own file in data/days/ with its seed
 * answers in data/seeds/. Add a new day here, then run `pnpm schedule` to give it a day.
 */
export const themeDays: Category = {
  slug: "theme",
  name: "Theme days",
  sets: [themeGarden, themeHouse, themeKitchen, themeMoving, themeParty, themeSky, themeTown, themeWild],
  tags: {},
};
