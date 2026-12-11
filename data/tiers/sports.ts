// Answer tiers for the scored prompts (see data/puzzles/build.ts). Drafted from Wikipedia page
// views by scripts/tiers.ts, then edited by hand. Answers not listed are obvious.
const tiers = `
[sports-1 #1] Name a sport.
uncommon: Polo | Golf | Gaelic Football | Rugby League | Hurling | Canadian Football | Capoeira | Fencing | Wrestling | Table Tennis | Curling | Squash | Bandy | Sepak Takraw | Handball | Field Hockey | Triathlon | Kickboxing | Real Tennis | Parkour | Petanque | Figure Skating | Horse Racing | Ten-pin Bowling | Bocce | Darts | Wushu | Kendo | Gymnastics | Pool | Softball | Surfing | Modern Pentathlon | Water Polo | Billiards | Croquet | Archery | Free Diving | Cheerleading | Skateboarding | Paragliding | Athletics | Biathlon | Shinty | Weightlifting | Skeleton | Rodeo | Lawn Bowls | Motor Racing | Rowing | Floorball | Powerlifting
rare: Korfball | Camogie | Rock Climbing | Orienteering | Dodgeball | Motocross | Racquetball | Rounders | Tug of War | Ultimate Frisbee | Snowboarding | Bobsleigh | Canoeing | Boccia | Shooting | Beach Volleyball | Alpine Skiing | Luge | BMX | Kitesurfing | Skydiving | Diving | Underwater Hockey | Wakeboarding | Ski Jumping | Swimming | Mountain Biking | Speed Skating | Dragon Boat Racing | Windsurfing | Artistic Swimming | Sailing | Cycling | Ski Mountaineering | Water Skiing | Freestyle Skiing | Footvolley | Stand-up Paddleboarding | Bodyboarding | Rafting | Short Track Speed Skating | Nordic Combined | Rally | Equestrian | Breaking | Cross-country Skiing

[sports-1 #2] Name a ball game (shuttlecocks, pucks and similar count).
uncommon: Futsal | Kabaddi | Australian Rules Football | Tennis | Netball | Polo | Golf | Gaelic Football | Rugby League | Hurling | Canadian Football | Table Tennis | Squash | Bandy | Sepak Takraw | Handball | Field Hockey | Real Tennis | Petanque | Ten-pin Bowling
rare: Bocce | Pool | Softball | Water Polo | Billiards | Croquet | Shinty | Lawn Bowls | Floorball | Korfball | Camogie | Dodgeball | Racquetball | Rounders | Ultimate Frisbee | Boccia | Beach Volleyball | Footvolley

[sports-1 #3] Name a team sport.
uncommon: Volleyball | Futsal | Kabaddi | Australian Rules Football | Netball | Polo | Gaelic Football | Rugby League | Hurling | Canadian Football | Bandy | Sepak Takraw | Handball
rare: Field Hockey | Softball | Water Polo | Shinty | Floorball | Korfball | Camogie | Dodgeball | Rounders | Ultimate Frisbee | Beach Volleyball | Footvolley

[sports-1 #4] Name a sport you can play on your own (not a team sport).
uncommon: Curling | Squash | Triathlon | Kickboxing | Real Tennis | Parkour | Petanque | Figure Skating | Horse Racing | Ten-pin Bowling | Bocce | Darts | Wushu | Kendo | Gymnastics | Pool | Surfing | Modern Pentathlon | Billiards | Croquet | Archery | Free Diving | Cheerleading | Skateboarding | Paragliding | Athletics | Biathlon | Weightlifting | Skeleton | Rodeo | Lawn Bowls | Motor Racing | Rowing | Powerlifting | Rock Climbing | Orienteering | Motocross | Racquetball | Tug of War
rare: Snowboarding | Bobsleigh | Canoeing | Boccia | Shooting | Alpine Skiing | Luge | BMX | Kitesurfing | Skydiving | Diving | Underwater Hockey | Wakeboarding | Ski Jumping | Swimming | Mountain Biking | Speed Skating | Dragon Boat Racing | Windsurfing | Artistic Swimming | Sailing | Cycling | Ski Mountaineering | Water Skiing | Freestyle Skiing | Stand-up Paddleboarding | Bodyboarding | Rafting | Short Track Speed Skating | Nordic Combined | Rally | Equestrian | Breaking | Cross-country Skiing

[sports-1 #5] Name a water sport or a winter sport.
uncommon: Snowboarding | Bobsleigh | Canoeing | Alpine Skiing | Luge | Kitesurfing | Diving | Underwater Hockey | Wakeboarding | Ski Jumping | Swimming | Speed Skating | Dragon Boat Racing | Windsurfing
rare: Artistic Swimming | Sailing | Ski Mountaineering | Water Skiing | Freestyle Skiing | Stand-up Paddleboarding | Bodyboarding | Rafting | Short Track Speed Skating | Nordic Combined | Cross-country Skiing

[sports-2 #1] Name a sport.
uncommon: Polo | Golf | Gaelic Football | Rugby League | Hurling | Canadian Football | Capoeira | Fencing | Wrestling | Table Tennis | Curling | Squash | Bandy | Sepak Takraw | Handball | Field Hockey | Triathlon | Kickboxing | Real Tennis | Parkour | Petanque | Figure Skating | Horse Racing | Ten-pin Bowling | Bocce | Darts | Wushu | Kendo | Gymnastics | Pool | Softball | Surfing | Modern Pentathlon | Water Polo | Billiards | Croquet | Archery | Free Diving | Cheerleading | Skateboarding | Paragliding | Athletics | Biathlon | Shinty | Weightlifting | Skeleton | Rodeo | Lawn Bowls | Motor Racing | Rowing | Floorball | Powerlifting
rare: Korfball | Camogie | Rock Climbing | Orienteering | Dodgeball | Motocross | Racquetball | Rounders | Tug of War | Ultimate Frisbee | Snowboarding | Bobsleigh | Canoeing | Boccia | Shooting | Beach Volleyball | Alpine Skiing | Luge | BMX | Kitesurfing | Skydiving | Diving | Underwater Hockey | Wakeboarding | Ski Jumping | Swimming | Mountain Biking | Speed Skating | Dragon Boat Racing | Windsurfing | Artistic Swimming | Sailing | Cycling | Ski Mountaineering | Water Skiing | Freestyle Skiing | Footvolley | Stand-up Paddleboarding | Bodyboarding | Rafting | Short Track Speed Skating | Nordic Combined | Rally | Equestrian | Breaking | Cross-country Skiing

[sports-2 #2] Name a sport that isn't a ball game.
uncommon: Kickboxing | Parkour | Figure Skating | Horse Racing | Darts | Wushu | Kendo | Gymnastics | Surfing | Modern Pentathlon | Archery | Free Diving | Cheerleading | Skateboarding | Paragliding | Athletics | Biathlon | Weightlifting | Skeleton | Rodeo | Motor Racing | Rowing | Powerlifting | Rock Climbing | Orienteering | Motocross | Tug of War | Snowboarding | Bobsleigh | Canoeing | Shooting | Alpine Skiing
rare: Luge | BMX | Kitesurfing | Skydiving | Diving | Underwater Hockey | Wakeboarding | Ski Jumping | Swimming | Mountain Biking | Speed Skating | Dragon Boat Racing | Windsurfing | Artistic Swimming | Sailing | Cycling | Ski Mountaineering | Water Skiing | Freestyle Skiing | Stand-up Paddleboarding | Bodyboarding | Rafting | Short Track Speed Skating | Nordic Combined | Rally | Equestrian | Breaking | Cross-country Skiing

[sports-2 #3] Name a sport in the Olympics (Paris 2024 or Milano Cortina 2026).
uncommon: Surfing | Water Polo | Biathlon | Skeleton | Rowing | Snowboarding | Bobsleigh | Canoeing | Alpine Skiing | Luge | Kitesurfing | Diving
rare: Ski Jumping | Swimming | Speed Skating | Windsurfing | Artistic Swimming | Sailing | Ski Mountaineering | Freestyle Skiing | Short Track Speed Skating | Nordic Combined | Cross-country Skiing

[sports-2 #4] Name a combat sport or a target or cue sport.
uncommon: Karate | Sambo | Aikido | Golf | Capoeira | Fencing | Wrestling | Curling | Kickboxing | Petanque | Ten-pin Bowling | Bocce
rare: Darts | Wushu | Kendo | Pool | Billiards | Croquet | Archery | Lawn Bowls | Boccia | Shooting

[sports-2 #5] Name a sport that wasn't in the Paris 2024 or Milano Cortina 2026 Olympics.
uncommon: Tennis | Netball | Esports | Aikido | Polo | Golf | Gaelic Football | Rugby League | Hurling | Canadian Football | Capoeira | Table Tennis | Squash | Bandy | Sepak Takraw | Handball | Field Hockey | Triathlon | Kickboxing | Real Tennis | Parkour | Petanque | Horse Racing | Ten-pin Bowling | Bocce | Darts | Wushu | Kendo | Gymnastics | Pool | Softball | Modern Pentathlon | Billiards | Croquet | Archery | Free Diving | Cheerleading | Skateboarding | Paragliding | Athletics
rare: Shinty | Weightlifting | Rodeo | Lawn Bowls | Motor Racing | Floorball | Powerlifting | Korfball | Camogie | Rock Climbing | Orienteering | Dodgeball | Motocross | Racquetball | Rounders | Tug of War | Ultimate Frisbee | Boccia | Shooting | Beach Volleyball | BMX | Skydiving | Underwater Hockey | Wakeboarding | Mountain Biking | Dragon Boat Racing | Cycling | Water Skiing | Footvolley | Stand-up Paddleboarding | Bodyboarding | Rafting | Rally | Equestrian | Breaking

[sports-3 #1] Name a sport.
uncommon: Polo | Golf | Gaelic Football | Rugby League | Hurling | Canadian Football | Capoeira | Fencing | Wrestling | Table Tennis | Curling | Squash | Bandy | Sepak Takraw | Handball | Field Hockey | Triathlon | Kickboxing | Real Tennis | Parkour | Petanque | Figure Skating | Horse Racing | Ten-pin Bowling | Bocce | Darts | Wushu | Kendo | Gymnastics | Pool | Softball | Surfing | Modern Pentathlon | Water Polo | Billiards | Croquet | Archery | Free Diving | Cheerleading | Skateboarding | Paragliding | Athletics | Biathlon | Shinty | Weightlifting | Skeleton | Rodeo | Lawn Bowls | Motor Racing | Rowing | Floorball | Powerlifting
rare: Korfball | Camogie | Rock Climbing | Orienteering | Dodgeball | Motocross | Racquetball | Rounders | Tug of War | Ultimate Frisbee | Snowboarding | Bobsleigh | Canoeing | Boccia | Shooting | Beach Volleyball | Alpine Skiing | Luge | BMX | Kitesurfing | Skydiving | Diving | Underwater Hockey | Wakeboarding | Ski Jumping | Swimming | Mountain Biking | Speed Skating | Dragon Boat Racing | Windsurfing | Artistic Swimming | Sailing | Cycling | Ski Mountaineering | Water Skiing | Freestyle Skiing | Footvolley | Stand-up Paddleboarding | Bodyboarding | Rafting | Short Track Speed Skating | Nordic Combined | Rally | Equestrian | Breaking | Cross-country Skiing

[sports-3 #2] Name a sport you can play on your own (not a team sport).
uncommon: Curling | Squash | Triathlon | Kickboxing | Real Tennis | Parkour | Petanque | Figure Skating | Horse Racing | Ten-pin Bowling | Bocce | Darts | Wushu | Kendo | Gymnastics | Pool | Surfing | Modern Pentathlon | Billiards | Croquet | Archery | Free Diving | Cheerleading | Skateboarding | Paragliding | Athletics | Biathlon | Weightlifting | Skeleton | Rodeo | Lawn Bowls | Motor Racing | Rowing | Powerlifting | Rock Climbing | Orienteering | Motocross | Racquetball | Tug of War
rare: Snowboarding | Bobsleigh | Canoeing | Boccia | Shooting | Alpine Skiing | Luge | BMX | Kitesurfing | Skydiving | Diving | Underwater Hockey | Wakeboarding | Ski Jumping | Swimming | Mountain Biking | Speed Skating | Dragon Boat Racing | Windsurfing | Artistic Swimming | Sailing | Cycling | Ski Mountaineering | Water Skiing | Freestyle Skiing | Stand-up Paddleboarding | Bodyboarding | Rafting | Short Track Speed Skating | Nordic Combined | Rally | Equestrian | Breaking | Cross-country Skiing

[sports-3 #3] Name a ball game (shuttlecocks, pucks and similar count).
uncommon: Futsal | Kabaddi | Australian Rules Football | Tennis | Netball | Polo | Golf | Gaelic Football | Rugby League | Hurling | Canadian Football | Table Tennis | Squash | Bandy | Sepak Takraw | Handball | Field Hockey | Real Tennis | Petanque | Ten-pin Bowling
rare: Bocce | Pool | Softball | Water Polo | Billiards | Croquet | Shinty | Lawn Bowls | Floorball | Korfball | Camogie | Dodgeball | Racquetball | Rounders | Ultimate Frisbee | Boccia | Beach Volleyball | Footvolley

[sports-3 #4] Name a water sport or a winter sport.
uncommon: Snowboarding | Bobsleigh | Canoeing | Alpine Skiing | Luge | Kitesurfing | Diving | Underwater Hockey | Wakeboarding | Ski Jumping | Swimming | Speed Skating | Dragon Boat Racing | Windsurfing
rare: Artistic Swimming | Sailing | Ski Mountaineering | Water Skiing | Freestyle Skiing | Stand-up Paddleboarding | Bodyboarding | Rafting | Short Track Speed Skating | Nordic Combined | Cross-country Skiing

[sports-3 #5] Name a sport in the Olympics (Paris 2024 or Milano Cortina 2026).
uncommon: Surfing | Water Polo | Biathlon | Skeleton | Rowing | Snowboarding | Bobsleigh | Canoeing | Alpine Skiing | Luge | Kitesurfing | Diving
rare: Ski Jumping | Swimming | Speed Skating | Windsurfing | Artistic Swimming | Sailing | Ski Mountaineering | Freestyle Skiing | Short Track Speed Skating | Nordic Combined | Cross-country Skiing
`;
export default tiers;
