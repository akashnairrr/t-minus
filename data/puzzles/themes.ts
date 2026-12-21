import type { Category } from "./build";
import themeBakery from "@/data/days/theme-bakery";
import themeBirds from "@/data/days/theme-birds";
import themeBody from "@/data/days/theme-body";
import themeBugs from "@/data/days/theme-bugs";
import themeCity from "@/data/days/theme-city";
import themeDogs from "@/data/days/theme-dogs";
import themeDrinks from "@/data/days/theme-drinks";
import themeFarm from "@/data/days/theme-farm";
import themeFestive from "@/data/days/theme-festive";
import themeFruit from "@/data/days/theme-fruit";
import themeGallery from "@/data/days/theme-gallery";
import themeGames from "@/data/days/theme-games";
import themeGarden from "@/data/days/theme-garden";
import themeGreengrocer from "@/data/days/theme-greengrocer";
import themeHouse from "@/data/days/theme-house";
import themeKitchen from "@/data/days/theme-kitchen";
import themeLab from "@/data/days/theme-lab";
import themeMovies from "@/data/days/theme-movies";
import themeMoving from "@/data/days/theme-moving";
import themeMusic from "@/data/days/theme-music";
import themeMyths from "@/data/days/theme-myths";
import themeOutdoors from "@/data/days/theme-outdoors";
import themeParty from "@/data/days/theme-party";
import themePrehistoric from "@/data/days/theme-prehistoric";
import themeRestaurant from "@/data/days/theme-restaurant";
import themeRoad from "@/data/days/theme-road";
import themeSchool from "@/data/days/theme-school";
import themeSea from "@/data/days/theme-sea";
import themeShapes from "@/data/days/theme-shapes";
import themeSky from "@/data/days/theme-sky";
import themeSpace from "@/data/days/theme-space";
import themeSports from "@/data/days/theme-sports";
import themeSweet from "@/data/days/theme-sweet";
import themeTech from "@/data/days/theme-tech";
import themeTown from "@/data/days/theme-town";
import themeToys from "@/data/days/theme-toys";
import themeTreasure from "@/data/days/theme-treasure";
import themeWardrobe from "@/data/days/theme-wardrobe";
import themeWeather from "@/data/days/theme-weather";
import themeWild from "@/data/days/theme-wild";
import themeWoods from "@/data/days/theme-woods";
import themeWorld from "@/data/days/theme-world";

/**
 * Theme days: since the 24 Dec 2026 restart, every daily puzzle is one. Each has seven open
 * prompts on one theme, every one scored by rarity, and its own file in data/days/ with its seed
 * answers in data/seeds/. Add a new day here, then run `pnpm schedule` to give it a day.
 */
export const themeDays: Category = {
  slug: "theme",
  name: "Theme days",
  sets: [
    themeBakery,
    themeBirds,
    themeBody,
    themeBugs,
    themeCity,
    themeDogs,
    themeDrinks,
    themeFarm,
    themeFestive,
    themeFruit,
    themeGallery,
    themeGames,
    themeGarden,
    themeGreengrocer,
    themeHouse,
    themeKitchen,
    themeLab,
    themeMovies,
    themeMoving,
    themeMusic,
    themeMyths,
    themeOutdoors,
    themeParty,
    themePrehistoric,
    themeRestaurant,
    themeRoad,
    themeSchool,
    themeSea,
    themeShapes,
    themeSky,
    themeSpace,
    themeSports,
    themeSweet,
    themeTech,
    themeTown,
    themeToys,
    themeTreasure,
    themeWardrobe,
    themeWeather,
    themeWild,
    themeWoods,
    themeWorld,
  ],
  tags: {},
};
