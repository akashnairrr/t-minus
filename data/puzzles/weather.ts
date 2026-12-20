import { defineCategory } from "./build";
import tiers from "../tiers/weather";

// Tags: st = storm, hz = weather hazard, tc = tropical cyclone (regional names), ts = part of a
// thunderstorm, cl = cloud, ge = one of the ten main cloud types, ca = cirro- or alto- cloud,
// pr = precipitation, fz = frozen precipitation, cd = cold or icy weather, wd = wind,
// nw = named regional wind, eu = European wind, bf = Beaufort scale term, bg = Beaufort breeze or
// gale, op = optical phenomenon, in = weather instrument
const data = `
# Storms
st hz tc: Hurricane
st hz tc: Typhoon
st hz tc: Cyclone | Tropical Cyclone
st tc: Willy-willy
st tc: Baguio
st hz: Tornado | Twister
st hz cd: Blizzard
st hz: Hailstorm
st hz: Dust Storm
st hz: Sandstorm
st hz: Haboob
st hz: Derecho
st hz cd: Ice Storm
st hz: Bomb Cyclone
st: Thunderstorm
st: Squall
st: Waterspout
st: Nor'easter
st: Supercell
st: Tropical Storm
st cd: Snowstorm
st: Windstorm
st: Dust Devil
st: Firestorm
st ts: Microburst | Downburst
# Clouds
cl ge: Cumulus
cl ge: Stratus
cl ge ts: Cumulonimbus
cl ge: Nimbostratus
cl ge: Stratocumulus
cl ge ca: Cirrus
cl ge ca: Altostratus
cl ge ca: Altocumulus
cl ge ca: Cirrostratus
cl ge ca: Cirrocumulus
cl: Lenticular Cloud | Lenticular
cl ts: Mammatus
cl ts: Shelf Cloud
cl: Noctilucent Cloud | Noctilucent
cl: Asperitas
cl: Pileus
cl ts: Wall Cloud
cl: Contrail
cl: Kelvin-Helmholtz Cloud
cl: Roll Cloud
cl ts: Anvil Cloud
cl: Mackerel Sky
cl: Fog
cl cd: Freezing Fog
# Precipitation
pr: Rain
pr: Drizzle
pr: Virga
pr: Acid Rain
pr: Shower | Rain Shower
pr fz cd: Snow
pr fz cd: Sleet
pr fz cd ts: Hail
pr fz cd: Graupel | Snow Pellets
pr fz cd: Ice Pellets
pr fz cd: Diamond Dust
pr fz cd: Snow Grains
pr cd: Freezing Rain
# Winds
wd nw: Chinook
wd nw: Santa Ana
wd nw: Harmattan
wd nw: Khamsin
wd nw: Simoom
wd nw: Zonda
wd nw: Pampero
wd nw: Williwaw
wd nw: Loo
wd nw: Nor'wester | Kalbaisakhi
wd nw: Southerly Buster
wd nw: Fremantle Doctor
wd nw: Brickfielder
wd nw eu: Mistral
wd nw eu: Sirocco
wd nw eu: Foehn | Föhn
wd nw eu: Bora
wd nw eu: Tramontane
wd nw eu: Levant | Levanter
wd nw eu: Meltemi | Etesian
wd nw eu: Helm Wind
wd: Trade Winds
wd: Jet Stream
wd: Westerlies
wd: Easterlies
wd: Monsoon
wd: Sea Breeze
wd: Land Breeze
wd: Zephyr
wd: Wind
# Beaufort scale
wd bf: Calm
wd bf: Light Air
wd bf: Storm
wd bf: Violent Storm
wd bf: Hurricane Force
wd bf bg: Light Breeze
wd bf bg: Gentle Breeze
wd bf bg: Moderate Breeze
wd bf bg: Fresh Breeze
wd bf bg: Strong Breeze
wd bf bg: Near Gale
wd bf bg: Gale
wd bf bg: Strong Gale
# Optical phenomena
op: Rainbow
op: Double Rainbow
op: Halo
op: Sun Dog | Parhelion | Sundog
op: Glory
op: Fogbow
op: Moonbow
op: Corona
op: Green Flash
op: Mirage
op: Crepuscular Rays
op: Brocken Spectre
op: Light Pillar
op: Cloud Iridescence
op: Circumhorizontal Arc
# Instruments
in: Barometer
in: Thermometer
in: Anemometer
in: Hygrometer
in: Rain Gauge
in: Weather Vane | Wind Vane
in: Weather Balloon | Radiosonde
in: Doppler Radar | Weather Radar
in: Sunshine Recorder | Campbell-Stokes Recorder
in: Psychrometer
in: Ceilometer
in: Windsock | Wind Sock
in: Pyranometer
in: Weather Satellite
# Other weather
hz: Flood
hz: Flash Flood
hz: Drought
hz: Heatwave | Heat Wave
hz: Storm Surge
hz: Wildfire
cd: Frost
cd: Hoarfrost
cd: Rime
cd: Black Ice
cd: Icicle
cd: Whiteout
cd: Polar Vortex
cd: Cold Snap | Cold Wave
ts hz: Lightning
ts: Thunder
ts: Ball Lightning
ts: St Elmo's Fire | Saint Elmo's Fire
ts: Heat Lightning
ts: Updraft
ts: Gust Front
Mist
Haze
Smog
Dew
Sunshine
Humidity
El Nino
La Nina
Wind Chill
Temperature Inversion
Rain Shadow
Indian Summer
Heat Dome
Atmospheric River
Cold Front
Warm Front
High Pressure | Anticyclone
Low Pressure | Depression
`;

export const weather = defineCategory({
  slug: "weather",
  name: "Weather",
  data,
  tiers,
  sets: [
    [
      ["*", "Name a weather word: a kind of weather, cloud, wind, storm or instrument."],
      ["wd", "Name a wind or a wind term."],
      ["-st -wd", "Name a weather word that isn't a storm or a wind."],
      ["st,hz", "Name a kind of storm or a weather hazard."],
      ["cl,pr", "Name a cloud or a kind of precipitation."],
      ["st", "Name a kind of storm (like a typhoon or a blizzard)."],
      ["fz", "Name a kind of frozen precipitation (like hail)."],
    ],
    [
      ["*", "Name a weather word: a kind of weather, cloud, wind, storm or instrument."],
      ["-wd", "Name a weather word that isn't about wind."],
      ["cl,pr", "Name a cloud or a kind of precipitation."],
      ["op,in,cl", "Name a cloud, an optical sky effect (like a rainbow) or a weather instrument."],
      ["st,hz,cd", "Name a storm, a weather hazard or a kind of cold weather."],
      ["cl", "Name a kind of cloud (like cumulus)."],
      ["fz", "Name a kind of frozen precipitation."],
    ],
    [
      ["*", "Name a weather word: a kind of weather, cloud, wind, storm or instrument."],
      ["-cl", "Name a weather word that isn't a cloud."],
      ["wd,cl", "Name a wind or a cloud."],
      ["st,hz", "Name a kind of storm or a weather hazard."],
      ["-wd", "Name a weather word that isn't about wind."],
      ["op", "Name an optical effect in the sky (like a rainbow)."],
      ["in", "Name a weather instrument."],
    ],
  ],
});
