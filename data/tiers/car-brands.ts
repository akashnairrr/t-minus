// Answer tiers for the scored prompts (see data/puzzles/build.ts). Drafted from Wikipedia page
// views by scripts/tiers.ts, then edited by hand. Answers not listed are obvious.
const tiers = `
[car-brands-1 #1] Name a car brand.
uncommon: Geely | MG | Polestar | Maybach | Cadillac | Peugeot | Lotus | Jeep | Saab | Opel | Alfa Romeo | BYD | Mini | Dodge | SAIC | Citroen | Maserati | Suzuki | Maruti Suzuki | Bentley | Fiat | Koenigsegg | Buick | Zeekr | Volvo | Pontiac | Oldsmobile | Edsel | Pagani | Dacia | Lada | Mitsubishi | AMC | Scion | XPeng | Lincoln | Isuzu | Smart | GMC | Ram | Acura | Yugo | Studebaker | Lancia | Infiniti | Datsun | SEAT | Hummer | Saturn | Trabant | Daihatsu | Mercury | Alpine | Packard | Plymouth | Chrysler | Genesis | Vauxhall | Skoda | Tata | DeLorean | Mahindra
rare: Great Wall | Chery | Fisker | TVR | Lynk & Co | Gordon Murray | Daewoo | Abarth | Li Auto | Morgan | Hudson | De Tomaso | Hongqi | Austin | Rover | Simca | Morris | Noble | Wartburg | Talbot | Borgward | Caterham | Zenvo | Venturi | Wuling | Spyker | Ariel | Triumph | DS | Holden | SSC | NIO | Cupra | Lucid | Hennessey | Haval | SsangYong | Rimac

[car-brands-1 #2] Name a European car brand.
uncommon: MG | Polestar | Maybach | Peugeot | Lotus | Saab | Opel | Alfa Romeo | Mini | Citroen | Maserati | Bentley | Fiat | Koenigsegg | Volvo | Pagani | Dacia | Lada | Smart | Yugo | Lancia | SEAT | Trabant | Alpine | TVR | Gordon Murray | Abarth | Morgan | Vauxhall | Skoda
rare: De Tomaso | Austin | Rover | Simca | Morris | Noble | Wartburg | Talbot | Borgward | Caterham | Zenvo | Venturi | Spyker | Ariel | Triumph | DS | Cupra | Rimac

[car-brands-1 #3] Name a car brand that still sells new cars.
uncommon: Geely | MG | Polestar | Maybach | Mazda | Renault | Chevrolet | Subaru | Lexus | Land Rover | Cadillac | Peugeot | Lotus | Jeep | Opel | Alfa Romeo | BYD | Mini | Dodge | SAIC | Citroen | Maserati | Suzuki | Maruti Suzuki | Bentley | Fiat | Koenigsegg | Buick | Zeekr | Volvo | Pagani | Dacia | Lada | Mitsubishi | XPeng | Lincoln | Isuzu | Smart | GMC | Ram | Acura | Lancia | Infiniti | SEAT | Hummer | Chrysler | Genesis | Vauxhall | Skoda | Tata | Mahindra
rare: Great Wall | Chery | Daihatsu | Alpine | TVR | Lynk & Co | Gordon Murray | Abarth | Li Auto | Morgan | De Tomaso | Hongqi | Noble | Borgward | Caterham | Zenvo | Venturi | Wuling | Spyker | Ariel | DS | Holden | SSC | NIO | Cupra | Lucid | Hennessey | Haval | SsangYong | Rimac

[car-brands-1 #5] Name a car brand that isn't Asian.
uncommon: MG | Polestar | Maybach | Jeep | Saab | Opel | Alfa Romeo | Mini | Dodge | Citroen | Maserati | Bentley | Fiat | Koenigsegg | Buick | Volvo | Pontiac | Oldsmobile | Edsel | Pagani | Dacia | Lada | AMC | Lincoln | Smart | GMC | Ram | Yugo | Studebaker | Lancia | SEAT | Hummer | Saturn | Trabant | Mercury | Alpine | Packard | Plymouth | Fisker | Chrysler | Vauxhall | Skoda | DeLorean
rare: TVR | Gordon Murray | Abarth | Morgan | Hudson | De Tomaso | Austin | Rover | Simca | Morris | Noble | Wartburg | Talbot | Borgward | Caterham | Zenvo | Venturi | Spyker | Ariel | Triumph | DS | Holden | SSC | Cupra | Lucid | Hennessey | Rimac

[car-brands-2 #1] Name a car brand.
uncommon: Geely | MG | Polestar | Maybach | Cadillac | Peugeot | Lotus | Jeep | Saab | Opel | Alfa Romeo | BYD | Mini | Dodge | SAIC | Citroen | Maserati | Suzuki | Maruti Suzuki | Bentley | Fiat | Koenigsegg | Buick | Zeekr | Volvo | Pontiac | Oldsmobile | Edsel | Pagani | Dacia | Lada | Mitsubishi | AMC | Scion | XPeng | Lincoln | Isuzu | Smart | GMC | Ram | Acura | Yugo | Studebaker | Lancia | Infiniti | Datsun | SEAT | Hummer | Saturn | Trabant | Daihatsu | Mercury | Alpine | Packard | Plymouth | Chrysler | Genesis | Vauxhall | Skoda | Tata | DeLorean | Mahindra
rare: Great Wall | Chery | Fisker | TVR | Lynk & Co | Gordon Murray | Daewoo | Abarth | Li Auto | Morgan | Hudson | De Tomaso | Hongqi | Austin | Rover | Simca | Morris | Noble | Wartburg | Talbot | Borgward | Caterham | Zenvo | Venturi | Wuling | Spyker | Ariel | Triumph | DS | Holden | SSC | NIO | Cupra | Lucid | Hennessey | Haval | SsangYong | Rimac

[car-brands-2 #3] Name an Asian car brand.
uncommon: Geely | Mazda | Subaru | Lexus | BYD | SAIC | Suzuki | Maruti Suzuki | Zeekr | Mitsubishi | Scion | XPeng | Isuzu | Acura | Infiniti | Genesis | Tata | Mahindra
rare: Great Wall | Chery | Datsun | Daihatsu | Lynk & Co | Daewoo | Li Auto | Hongqi | Wuling | NIO | Haval | SsangYong

[car-brands-2 #4] Name a car brand that isn't European.
uncommon: Geely | Cadillac | Jeep | BYD | Dodge | SAIC | Suzuki | Maruti Suzuki | Buick | Zeekr | Pontiac | Oldsmobile | Edsel | Mitsubishi | AMC | Scion | XPeng | Lincoln | Isuzu | GMC | Ram | Acura | Studebaker | Infiniti | Datsun | Hummer | Saturn | Chrysler | Genesis | Tata | DeLorean | Mahindra
rare: Great Wall | Chery | Daihatsu | Mercury | Packard | Plymouth | Fisker | Lynk & Co | Daewoo | Li Auto | Hudson | Hongqi | Wuling | Holden | SSC | NIO | Lucid | Hennessey | Haval | SsangYong

[car-brands-2 #5] Name a European car brand that still sells new cars.
uncommon: MG | Polestar | Maybach | Renault | Land Rover | Peugeot | Lotus | Opel | Alfa Romeo | Mini | Citroen | Maserati | Bentley | Fiat | Koenigsegg | Volvo | Pagani | Dacia | Lada | Smart | Lancia | SEAT | Alpine | Vauxhall | Skoda
rare: TVR | Gordon Murray | Abarth | Morgan | De Tomaso | Noble | Borgward | Caterham | Zenvo | Venturi | Spyker | Ariel | DS | Cupra | Rimac

[car-brands-3 #1] Name a car brand.
uncommon: Geely | MG | Polestar | Maybach | Cadillac | Peugeot | Lotus | Jeep | Saab | Opel | Alfa Romeo | BYD | Mini | Dodge | SAIC | Citroen | Maserati | Suzuki | Maruti Suzuki | Bentley | Fiat | Koenigsegg | Buick | Zeekr | Volvo | Pontiac | Oldsmobile | Edsel | Pagani | Dacia | Lada | Mitsubishi | AMC | Scion | XPeng | Lincoln | Isuzu | Smart | GMC | Ram | Acura | Yugo | Studebaker | Lancia | Infiniti | Datsun | SEAT | Hummer | Saturn | Trabant | Daihatsu | Mercury | Alpine | Packard | Plymouth | Chrysler | Genesis | Vauxhall | Skoda | Tata | DeLorean | Mahindra
rare: Great Wall | Chery | Fisker | TVR | Lynk & Co | Gordon Murray | Daewoo | Abarth | Li Auto | Morgan | Hudson | De Tomaso | Hongqi | Austin | Rover | Simca | Morris | Noble | Wartburg | Talbot | Borgward | Caterham | Zenvo | Venturi | Wuling | Spyker | Ariel | Triumph | DS | Holden | SSC | NIO | Cupra | Lucid | Hennessey | Haval | SsangYong | Rimac

[car-brands-3 #2] Name a car brand that isn't American.
uncommon: Geely | MG | Polestar | Maybach | Subaru | Lexus | Land Rover | Peugeot | Lotus | Saab | Opel | Alfa Romeo | BYD | Mini | SAIC | Citroen | Maserati | Suzuki | Maruti Suzuki | Bentley | Fiat | Koenigsegg | Zeekr | Volvo | Pagani | Dacia | Lada | Mitsubishi | Scion | XPeng | Isuzu | Smart | Acura | Yugo | Lancia | Infiniti | Datsun | SEAT | Trabant | Daihatsu | Alpine | TVR | Lynk & Co | Gordon Murray | Genesis | Vauxhall | Skoda | Tata | Mahindra
rare: Great Wall | Chery | Daewoo | Abarth | Li Auto | Morgan | De Tomaso | Hongqi | Austin | Rover | Simca | Morris | Noble | Wartburg | Talbot | Borgward | Caterham | Zenvo | Venturi | Wuling | Spyker | Ariel | Triumph | DS | Holden | NIO | Cupra | Haval | SsangYong | Rimac

[car-brands-3 #4] Name a European car brand.
uncommon: MG | Polestar | Maybach | Peugeot | Lotus | Saab | Opel | Alfa Romeo | Mini | Citroen | Maserati | Bentley | Fiat | Koenigsegg | Volvo | Pagani | Dacia | Lada | Smart | Yugo | Lancia | SEAT | Trabant | Alpine | TVR | Gordon Murray | Abarth | Morgan | Vauxhall | Skoda
rare: De Tomaso | Austin | Rover | Simca | Morris | Noble | Wartburg | Talbot | Borgward | Caterham | Zenvo | Venturi | Spyker | Ariel | Triumph | DS | Cupra | Rimac

[car-brands-1 #4] Name a car brand from Britain, Germany or Japan.
uncommon: Maybach | Mazda | Subaru | Land Rover | Lexus | Opel | Mini | Suzuki | Bentley | Mitsubishi | Isuzu | Acura | Infiniti | Datsun | Trabant | Daihatsu | TVR | Gordon Murray | Vauxhall | MG
rare: Lotus | Wartburg | Borgward | Caterham | Austin | Ariel | Smart | Morgan | Scion | Triumph | Rover | Noble | Morris

[car-brands-2 #2] Name a car brand from Asia, the US or Sweden.
uncommon: Geely | Polestar | Chrysler | Jeep | Dodge | Tata | Suzuki | Maruti Suzuki | Volvo | Buick | Mitsubishi | Zeekr | Koenigsegg | Oldsmobile | Plymouth | Edsel | AMC | XPeng | Isuzu | Acura | Studebaker | Infiniti | Hummer | Datsun | Li Auto | Daihatsu | Packard | Daewoo | Lynk & Co | Mercury | Genesis | DeLorean | Mahindra
rare: Great Wall | Chery | Tesla | Ram | Pontiac | Hyundai | Ford | Lincoln | Saab | Wuling | Scion | Hudson | BYD | SSC | NIO | Hongqi | Lucid | GMC | SAIC | Hennessey | Haval | SsangYong | Fisker

[car-brands-3 #3] Name a car brand from Britain, Italy, France or Korea.
uncommon: Maserati | Alfa Romeo | Citroen | Bentley | Fiat | Lancia | TVR | Gordon Murray | DS | Daewoo | Abarth | De Tomaso | Simca | Lotus | Genesis | Vauxhall | Hyundai | MG
rare: Talbot | Caterham | Alpine | Austin | Ariel | Morgan | Triumph | Rover | Noble | Pagani | Morris | Venturi | SsangYong

[car-brands-3 #5] Name a car brand from Asia, the US or Sweden.
uncommon: Geely | Polestar | Chrysler | Jeep | Dodge | Tata | Suzuki | Maruti Suzuki | Volvo | Buick | Mitsubishi | Zeekr | Koenigsegg | Oldsmobile | Plymouth | Edsel | AMC | XPeng | Isuzu | Acura | Studebaker | Infiniti | Hummer | Datsun | Li Auto | Daihatsu | Packard | Daewoo | Lynk & Co | Mercury | Genesis | DeLorean | Mahindra
rare: Great Wall | Chery | Tesla | Ram | Pontiac | Hyundai | Ford | Lincoln | Saab | Wuling | Scion | Hudson | BYD | SSC | NIO | Hongqi | Lucid | GMC | SAIC | Hennessey | Haval | SsangYong | Fisker
`;
export default tiers;
