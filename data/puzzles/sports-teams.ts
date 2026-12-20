import { defineCategory } from "./build";
import tiers from "../tiers/sports-teams";

// Tags: nba, nfl, mlb, ipl = has played in the IPL, fb = football (soccer) club, en = English club,
// es = Spanish club, it = Italian club, de = German club, sa = South American club, ld = London club,
// f1 = Formula 1 team, ca = based in California, tx = based in Texas
const data = `
# NBA
nba ca: Los Angeles Lakers | LA Lakers | Lakers
nba: Boston Celtics | Celtics
nba ca: Golden State Warriors | Warriors
nba: Chicago Bulls | Bulls
nba: Miami Heat | Heat
nba: New York Knicks | Knicks
nba: Brooklyn Nets | Nets
nba: Philadelphia 76ers | 76ers | Sixers
nba: Toronto Raptors | Raptors
nba: Milwaukee Bucks | Bucks
nba: Cleveland Cavaliers | Cavaliers | Cavs
nba: Detroit Pistons | Pistons
nba: Indiana Pacers | Pacers
nba: Atlanta Hawks | Hawks
nba: Charlotte Hornets | Hornets
nba: Orlando Magic | Magic
nba: Washington Wizards | Wizards
nba: Denver Nuggets | Nuggets
nba: Minnesota Timberwolves | Timberwolves
nba: Oklahoma City Thunder | Thunder | OKC
nba: Portland Trail Blazers | Trail Blazers | Blazers
nba: Utah Jazz | Jazz
nba ca: Los Angeles Clippers | LA Clippers | Clippers
nba: Phoenix Suns | Suns
nba ca: Sacramento Kings | Kings
nba tx: Dallas Mavericks | Mavericks | Mavs
nba tx: Houston Rockets | Rockets
nba: Memphis Grizzlies | Grizzlies
nba: New Orleans Pelicans | Pelicans
nba tx: San Antonio Spurs
# NFL
nfl: New England Patriots | Patriots
nfl: Buffalo Bills | Bills
nfl: Miami Dolphins | Dolphins
nfl: New York Jets | Jets
nfl: Baltimore Ravens | Ravens
nfl: Cincinnati Bengals | Bengals
nfl: Cleveland Browns | Browns
nfl: Pittsburgh Steelers | Steelers
nfl tx: Houston Texans | Texans
nfl: Indianapolis Colts | Colts
nfl: Jacksonville Jaguars | Jaguars
nfl: Tennessee Titans | Titans
nfl: Denver Broncos | Broncos
nfl: Kansas City Chiefs | Chiefs
nfl: Las Vegas Raiders | Raiders | Oakland Raiders
nfl ca: Los Angeles Chargers | Chargers
nfl tx: Dallas Cowboys | Cowboys
nfl: New York Giants
nfl: Philadelphia Eagles | Eagles
nfl: Washington Commanders | Commanders
nfl: Chicago Bears | Bears
nfl: Detroit Lions | Lions
nfl: Green Bay Packers | Packers
nfl: Minnesota Vikings | Vikings
nfl: Atlanta Falcons | Falcons
nfl: Carolina Panthers | Panthers
nfl: New Orleans Saints | Saints
nfl: Tampa Bay Buccaneers | Buccaneers | Bucs
nfl: Arizona Cardinals
nfl ca: Los Angeles Rams | LA Rams | Rams
nfl ca: San Francisco 49ers | 49ers | Niners
nfl: Seattle Seahawks | Seahawks
# MLB
mlb: New York Yankees | Yankees
mlb: Boston Red Sox | Red Sox
mlb: Toronto Blue Jays | Blue Jays
mlb: Baltimore Orioles | Orioles
mlb: Tampa Bay Rays | Rays
mlb: Chicago White Sox | White Sox
mlb: Cleveland Guardians | Guardians | Cleveland Indians
mlb: Detroit Tigers | Tigers
mlb: Kansas City Royals | Royals
mlb: Minnesota Twins | Twins
mlb tx: Houston Astros | Astros
mlb: Seattle Mariners | Mariners
mlb tx: Texas Rangers | Rangers
mlb ca: Los Angeles Angels | Angels
mlb ca: Athletics | Oakland Athletics | A's
mlb: Atlanta Braves | Braves
mlb: Miami Marlins | Marlins
mlb: New York Mets | Mets
mlb: Philadelphia Phillies | Phillies
mlb: Washington Nationals | Nationals
mlb: Chicago Cubs | Cubs
mlb: Cincinnati Reds | Reds
mlb: Milwaukee Brewers | Brewers
mlb: Pittsburgh Pirates | Pirates
mlb: St. Louis Cardinals | Saint Louis Cardinals
mlb: Arizona Diamondbacks | Diamondbacks | D-backs
mlb: Colorado Rockies | Rockies
mlb ca: Los Angeles Dodgers | LA Dodgers | Dodgers
mlb ca: San Diego Padres | Padres
mlb ca: San Francisco Giants
# IPL
ipl: Mumbai Indians | MI
ipl: Chennai Super Kings | CSK
ipl: Royal Challengers Bengaluru | Royal Challengers Bangalore | RCB
ipl: Kolkata Knight Riders | KKR
ipl: Delhi Capitals | Delhi Daredevils | DC
ipl: Punjab Kings | Kings XI Punjab | PBKS
ipl: Rajasthan Royals | RR
ipl: Sunrisers Hyderabad | SRH
ipl: Lucknow Super Giants | LSG
ipl: Gujarat Titans | GT
ipl: Deccan Chargers
ipl: Pune Warriors India | Pune Warriors
ipl: Kochi Tuskers Kerala | Kochi Tuskers
ipl: Rising Pune Supergiant | Rising Pune Supergiants
ipl: Gujarat Lions
# English football
fb en: Manchester United | Man United | Man Utd
fb en: Manchester City | Man City
fb en: Liverpool
fb en ld: Arsenal
fb en ld: Chelsea
fb en ld: Tottenham Hotspur | Tottenham
fb en: Everton
fb en: Newcastle United | Newcastle
fb en: Aston Villa
fb en ld: West Ham United | West Ham
fb en: Leeds United | Leeds
fb en: Leicester City | Leicester
fb en: Nottingham Forest
fb en: Brighton & Hove Albion | Brighton
fb en: Wolverhampton Wanderers | Wolves
fb en ld: Crystal Palace
fb en ld: Fulham
fb en ld: Brentford
fb en: Bournemouth
fb en: Southampton
fb en: Sunderland
fb en: Burnley
# Spanish football
fb es: Real Madrid
fb es: FC Barcelona | Barcelona | Barca
fb es: Atletico Madrid | Atletico
fb es: Sevilla
fb es: Valencia
fb es: Villarreal
fb es: Real Sociedad
fb es: Athletic Bilbao | Athletic Club
fb es: Real Betis | Betis
# Italian football
fb it: Juventus | Juve
fb it: AC Milan
fb it: Inter Milan | Inter | Internazionale
fb it: Napoli
fb it: AS Roma | Roma
fb it: Lazio
fb it: Fiorentina
fb it: Atalanta
# German football
fb de: Bayern Munich | Bayern | Bayern Munchen
fb de: Borussia Dortmund | Dortmund | BVB
fb de: Bayer Leverkusen | Leverkusen
fb de: RB Leipzig
fb de: Schalke 04 | Schalke
fb de: Borussia Monchengladbach | Gladbach
fb de: Eintracht Frankfurt
fb de: Werder Bremen
fb de: VfB Stuttgart
fb de: Hamburger SV | Hamburg SV
# Other football
fb: Paris Saint-Germain | PSG
fb: Olympique de Marseille | Marseille
fb: Olympique Lyonnais | Lyon
fb: AS Monaco | Monaco
fb: Ajax
fb: PSV Eindhoven | PSV
fb: Feyenoord
fb: Benfica
fb: FC Porto | Porto
fb: Sporting CP | Sporting Lisbon
fb: Galatasaray
fb: Fenerbahce
fb: Celtic FC | Glasgow Celtic
fb: Rangers FC | Glasgow Rangers
fb ca: LA Galaxy
fb: Inter Miami
fb: Al Nassr
fb: Al Hilal
fb sa: Boca Juniors | Boca
fb sa: River Plate
fb sa: Flamengo
fb sa: Santos
fb sa: Palmeiras
fb sa: Corinthians
fb sa: Sao Paulo FC
fb sa: Fluminense
fb sa: Gremio
fb sa: Penarol
fb sa: Nacional
# Formula 1
f1: Ferrari | Scuderia Ferrari
f1: Mercedes
f1: Red Bull Racing | Red Bull
f1: McLaren
f1: Williams
f1: Aston Martin
f1: Alpine
f1: Renault
f1: Haas
f1: Sauber | Kick Sauber
f1: Audi
f1: Racing Bulls | AlphaTauri | Toro Rosso
f1: Cadillac
f1: Lotus
f1: Brabham
f1: Tyrrell
f1: Benetton
f1: Jordan
f1: Minardi
f1: Force India
f1: Racing Point
`;

export const sportsTeams = defineCategory({
  slug: "sports-teams",
  name: "Sports teams",
  data,
  tiers,
  sets: [
    [
      ["*", "Name a professional sports team or club."],
      ["-fb", "Name a team that isn't a football (soccer) club."],
      ["nba,ipl,en", "Name an NBA team, an IPL team or a Premier League club."],
      ["nfl,ipl,sa", "Name an NFL team, an IPL team or a South American football club."],
      ["fb -en", "Name a football (soccer) club that isn't English."],
      ["f1", "Name a Formula 1 team (past or present)."],
      ["es,it,sa", "Name a football club from Spain, Italy or South America."],
    ],
    [
      ["*", "Name a professional sports team or club."],
      ["fb", "Name a football (soccer) club."],
      ["en,es,it,sa", "Name a football club from England, Spain, Italy or South America."],
      ["mlb,ipl,de", "Name a Major League Baseball team, an IPL team or a German football club."],
      ["f1,ipl,de,it", "Name a Formula 1 team, an IPL team or a German or Italian football club."],
      ["f1", "Name a Formula 1 team (past or present)."],
      ["es,it,sa", "Name a football club from Spain, Italy or South America."],
    ],
    [
      ["*", "Name a professional sports team or club."],
      ["nba,ipl,es", "Name an NBA team, an IPL team or a Spanish football club."],
      ["mlb,ipl,it", "Name a Major League Baseball team, an IPL team or an Italian football club."],
      ["-fb", "Name a team that isn't a football (soccer) club."],
      ["fb", "Name a football (soccer) club."],
      ["f1", "Name a Formula 1 team (past or present)."],
      ["sa", "Name a South American football club."],
    ],
  ],
});
