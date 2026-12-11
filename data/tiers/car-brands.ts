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

[car-brands-1 #4] Name a British or German car brand.
uncommon: MG | Aston Martin | Maybach | Land Rover | Lotus | Opel | Mini | Bentley | Smart | Trabant | TVR | Gordon Murray | Morgan | Vauxhall
rare: Austin | Rover | Morris | Noble | Wartburg | Borgward | Caterham | Ariel | Triumph

[car-brands-1 #5] Name a car brand that isn't Asian.
uncommon: MG | Polestar | Maybach | Jeep | Saab | Opel | Alfa Romeo | Mini | Dodge | Citroen | Maserati | Bentley | Fiat | Koenigsegg | Buick | Volvo | Pontiac | Oldsmobile | Edsel | Pagani | Dacia | Lada | AMC | Lincoln | Smart | GMC | Ram | Yugo | Studebaker | Lancia | SEAT | Hummer | Saturn | Trabant | Mercury | Alpine | Packard | Plymouth | Fisker | Chrysler | Vauxhall | Skoda | DeLorean
rare: TVR | Gordon Murray | Abarth | Morgan | Hudson | De Tomaso | Austin | Rover | Simca | Morris | Noble | Wartburg | Talbot | Borgward | Caterham | Zenvo | Venturi | Spyker | Ariel | Triumph | DS | Holden | SSC | Cupra | Lucid | Hennessey | Rimac

[car-brands-2 #1] Name a car brand.
uncommon: Geely | MG | Polestar | Maybach | Cadillac | Peugeot | Lotus | Jeep | Saab | Opel | Alfa Romeo | BYD | Mini | Dodge | SAIC | Citroen | Maserati | Suzuki | Maruti Suzuki | Bentley | Fiat | Koenigsegg | Buick | Zeekr | Volvo | Pontiac | Oldsmobile | Edsel | Pagani | Dacia | Lada | Mitsubishi | AMC | Scion | XPeng | Lincoln | Isuzu | Smart | GMC | Ram | Acura | Yugo | Studebaker | Lancia | Infiniti | Datsun | SEAT | Hummer | Saturn | Trabant | Daihatsu | Mercury | Alpine | Packard | Plymouth | Chrysler | Genesis | Vauxhall | Skoda | Tata | DeLorean | Mahindra
rare: Great Wall | Chery | Fisker | TVR | Lynk & Co | Gordon Murray | Daewoo | Abarth | Li Auto | Morgan | Hudson | De Tomaso | Hongqi | Austin | Rover | Simca | Morris | Noble | Wartburg | Talbot | Borgward | Caterham | Zenvo | Venturi | Wuling | Spyker | Ariel | Triumph | DS | Holden | SSC | NIO | Cupra | Lucid | Hennessey | Haval | SsangYong | Rimac

[car-brands-2 #2] Name an Asian or American car brand.
uncommon: Geely | Cadillac | Jeep | BYD | Dodge | SAIC | Suzuki | Maruti Suzuki | Buick | Zeekr | Pontiac | Oldsmobile | Edsel | Mitsubishi | AMC | Scion | XPeng | Lincoln | Isuzu | GMC | Ram | Acura | Studebaker | Infiniti | Datsun | Hummer | Saturn | Chrysler | Genesis | Tata | DeLorean | Mahindra
rare: Great Wall | Chery | Daihatsu | Mercury | Packard | Plymouth | Fisker | Lynk & Co | Daewoo | Li Auto | Hudson | Hongqi | Wuling | SSC | NIO | Lucid | Hennessey | Haval | SsangYong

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

[car-brands-3 #3] Name a British, Italian or French car brand.
uncommon: MG | Lotus | Alfa Romeo | Mini | Citroen | Maserati | Bentley | Fiat | Pagani | Lancia | Alpine | TVR | Gordon Murray | Abarth | Morgan | De Tomaso | Vauxhall
rare: Austin | Rover | Simca | Morris | Noble | Talbot | Caterham | Venturi | Ariel | Triumph | DS

[car-brands-3 #4] Name a European car brand.
uncommon: MG | Polestar | Maybach | Peugeot | Lotus | Saab | Opel | Alfa Romeo | Mini | Citroen | Maserati | Bentley | Fiat | Koenigsegg | Volvo | Pagani | Dacia | Lada | Smart | Yugo | Lancia | SEAT | Trabant | Alpine | TVR | Gordon Murray | Abarth | Morgan | Vauxhall | Skoda
rare: De Tomaso | Austin | Rover | Simca | Morris | Noble | Wartburg | Talbot | Borgward | Caterham | Zenvo | Venturi | Spyker | Ariel | Triumph | DS | Cupra | Rimac

[car-brands-3 #5] Name an Asian or American car brand.
uncommon: Geely | Cadillac | Jeep | BYD | Dodge | SAIC | Suzuki | Maruti Suzuki | Buick | Zeekr | Pontiac | Oldsmobile | Edsel | Mitsubishi | AMC | Scion | XPeng | Lincoln | Isuzu | GMC | Ram | Acura | Studebaker | Infiniti | Datsun | Hummer | Saturn | Chrysler | Genesis | Tata | DeLorean | Mahindra
rare: Great Wall | Chery | Daihatsu | Mercury | Packard | Plymouth | Fisker | Lynk & Co | Daewoo | Li Auto | Hudson | Hongqi | Wuling | SSC | NIO | Lucid | Hennessey | Haval | SsangYong
`;
export default tiers;
