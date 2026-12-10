import { defineCategory } from "./build";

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
  sets: [
    [
      ["*", "Name a sport."],
      ["bl", "Name a sport played with a ball (or shuttlecock)."],
      ["bl tm", "Name a team ball game."],
      ["st", "Name a sport played with a bat, stick, club, cue or mallet."],
      ["nt", "Name a sport played over a net."],
      ["rq", "Name a racquet or paddle sport."],
      ["tm st", "Name a team sport played with a bat or stick."],
    ],
    [
      ["*", "Name a sport."],
      ["cb", "Name a combat sport."],
      ["cb ol", "Name a combat sport that was in the Paris 2024 Olympics."],
      ["wa", "Name a water sport."],
      ["wa ol", "Name a water sport that was in the Paris 2024 Olympics."],
      ["wi ol", "Name a sport at the 2026 Winter Olympics."],
      ["ic", "Name a Winter Olympic sport played or raced on ice."],
    ],
    [
      ["*", "Name a sport."],
      ["uk", "Name a sport whose modern form was invented in the UK."],
      ["us", "Name a sport invented in the United States."],
      ["tg", "Name a target or cue sport."],
      ["bl us", "Name a ball game invented in the United States."],
      ["bl uk", "Name a ball game whose modern form was invented in the UK."],
      ["bl tg", "Name a target or cue sport played with a ball."],
    ],
  ],
});
