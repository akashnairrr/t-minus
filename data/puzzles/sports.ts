import { defineCategory } from "./build";
import tiers from "../tiers/sports";

// Tags: bl = ball (or shuttlecock, puck or ball-like object) game, tm = team, st = played with a
// bat, stick, club, cue or mallet, nt = over a net, rq = racquet or paddle, tg = target or
// cue sport, cb = combat, wa = water, wi = winter, ic = on ice, ol = Olympic (Paris 2024 or
// Milano Cortina 2026), uk / us = modern game invented in the UK / US
const data = `
# Team ball games
@ bl tm
uk: Soccer | Football | Association Football
uk: Rugby Union | Rugby
uk: Rugby League
us: American Football | Gridiron
Canadian Football
Australian Rules Football | Aussie Rules | AFL
Gaelic Football
us: Basketball
us nt: Volleyball
us nt: Beach Volleyball
Handball | Team Handball
uk: Netball
wa ol: Water Polo
Futsal
Korfball
nt: Sepak Takraw
nt: Footvolley
Kabaddi
Dodgeball
Ultimate Frisbee | Ultimate
@ bl tm st
uk: Cricket
us: Baseball
us: Softball
uk: Field Hockey | Hockey
Lacrosse
Hurling
Camogie
Shinty
Polo
uk: Rounders
Bandy
Floorball
# Racquet and net
@ bl rq
uk nt: Tennis | Lawn Tennis
uk nt: Badminton
uk nt: Table Tennis | Ping Pong
uk: Squash
us: Racquetball
nt: Padel
us nt: Pickleball
Real Tennis
Jai Alai | Basque Pelota | Pelota
# Target and cue
@ bl tg
uk st: Golf
Ten-pin Bowling | Bowling
Lawn Bowls | Bowls
Bocce
Petanque | Boules
st: Croquet
Boccia
st: Snooker
st: Pool | Pocket Billiards
st: Billiards
@ tg
Archery
uk: Darts
Shooting
uk wi ic ol: Curling
@
# Combat
@ cb
ol: Boxing
ol: Wrestling
ol: Judo
ol: Taekwondo
ol: Fencing
Karate
Kickboxing
Mixed Martial Arts | MMA
Muay Thai
Sumo
Kendo
Brazilian Jiu-Jitsu | BJJ | Jiu-Jitsu
Wushu | Kung Fu
Sambo
Capoeira
Aikido
@
# Water
@ wa
ol: Swimming
ol: Diving
ol: Rowing
ol: Canoeing | Kayaking | Canoe Sprint | Canoe Slalom
ol: Sailing | Yachting
ol: Surfing
ol: Artistic Swimming | Synchronized Swimming | Synchronised Swimming
Water Skiing
Wakeboarding
ol: Windsurfing
ol: Kitesurfing | Kiteboarding
Rafting | White Water Rafting
Bodyboarding
Stand-up Paddleboarding | Paddleboarding | SUP
Dragon Boat Racing | Dragon Boating
Underwater Hockey
Free Diving | Freediving
@
# Winter
@ wi ol
tm st ic: Ice Hockey
ic: Figure Skating
ic: Speed Skating
ic: Short Track Speed Skating | Short Track
ic: Bobsleigh | Bobsled
ic: Luge
ic: Skeleton
Alpine Skiing | Skiing | Downhill Skiing
Cross-country Skiing
Ski Jumping
Biathlon
Nordic Combined
Freestyle Skiing
Snowboarding
Ski Mountaineering | Skimo
@
# Others
Athletics | Track and Field
Marathon
Gymnastics
Weightlifting
Powerlifting
Cycling
BMX
Mountain Biking
Triathlon
Modern Pentathlon
Equestrian | Show Jumping | Dressage
Horse Racing
Motor Racing | Formula One | F1
Rally | Rallying
Motocross
Skateboarding
Rock Climbing | Climbing | Sport Climbing | Bouldering
Breaking | Breakdancing
Chess
Esports
Cheerleading
Parkour
Orienteering
Skydiving
Paragliding
Fishing | Angling
Rodeo
Tug of War
`;

export const sports = defineCategory({
  slug: "sports",
  name: "Sports",
  data,
  tiers,
  sets: [
    [
      ["*", "Name a sport."],
      ["bl", "Name a ball game (shuttlecocks, pucks and similar count)."],
      ["tm", "Name a team sport."],
      ["-tm", "Name a sport you can play on your own (not a team sport)."],
      ["wa,wi", "Name a water sport or a winter sport."],
      ["nt", "Name a sport played over a net."],
      ["rq", "Name a sport played with a racquet or paddle."],
    ],
    [
      ["*", "Name a sport."],
      ["-bl", "Name a sport that isn't a ball game."],
      ["ol", "Name a sport in the Olympics (Paris 2024 or Milano Cortina 2026)."],
      ["cb,tg", "Name a combat sport or a target or cue sport."],
      ["-ol", "Name a sport that wasn't in the Paris 2024 or Milano Cortina 2026 Olympics."],
      ["ic", "Name a sport played on ice."],
      ["tg", "Name a target or cue sport (like archery or snooker)."],
    ],
    [
      ["*", "Name a sport."],
      ["-tm", "Name a sport you can play on your own (not a team sport)."],
      ["bl", "Name a ball game (shuttlecocks, pucks and similar count)."],
      ["wa,wi", "Name a water sport or a winter sport."],
      ["ol", "Name a sport in the Olympics (Paris 2024 or Milano Cortina 2026)."],
      ["cb", "Name a combat sport (like boxing or judo)."],
      ["nt", "Name a sport played over a net (like volleyball)."],
    ],
  ],
});
