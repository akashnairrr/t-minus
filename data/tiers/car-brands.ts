// Answer tiers for the scored prompts (see data/puzzles/build.ts). Drafted from Wikipedia page
// views by scripts/tiers.ts, then edited by hand. Answers not listed are obvious.
const tiers = `
[car-brands-1 #1] Name a car brand.
uncommon: Cadillac | Peugeot | Lotus | Jeep | Saab | Opel | Alfa Romeo | BYD | Mini | Dodge | SAIC | Citroen | Maserati | Suzuki | Maruti Suzuki | Bentley | Fiat | Koenigsegg | Buick | Zeekr | Volvo | Pontiac | Oldsmobile | Edsel | Pagani | Dacia | Lada | Mitsubishi | AMC | Scion | XPeng | Lincoln | Isuzu | Smart | GMC | Ram | Acura | Yugo | Studebaker | Lancia | Infiniti | Datsun | SEAT | Hummer | Saturn | Trabant | Daihatsu | Mercury | Alpine | Packard | Plymouth
rare: Fisker | TVR | Lynk & Co | Gordon Murray | Daewoo | Chrysler | Abarth | Li Auto | Morgan | Hudson | De Tomaso | Hongqi | Austin | Rover | Simca | Morris | Genesis | Vauxhall | Noble | Wartburg | Rolls-Royce | Talbot | Borgward | Caterham | Skoda | Zenvo | Venturi | Wuling | Spyker | Ariel | Triumph | DS | Holden | Tata | SSC | NIO | Cupra | DeLorean | Lucid | Hennessey | Mahindra | Haval | SsangYong | Rimac

[car-brands-1 #2] Name a European car brand.
uncommon: Peugeot | Lotus | Saab | Opel | Alfa Romeo | Mini | Citroen | Maserati | Bentley | Fiat | Koenigsegg | Volvo | Pagani | Dacia | Lada | Smart | Yugo | Lancia | SEAT | Trabant | Alpine | TVR | Gordon Murray | Abarth | Morgan
rare: De Tomaso | Austin | Rover | Simca | Morris | Vauxhall | Noble | Wartburg | Rolls-Royce | Talbot | Borgward | Caterham | Skoda | Zenvo | Venturi | Spyker | Ariel | Triumph | DS | Cupra | Rimac

[car-brands-1 #3] Name a car brand that still sells new cars.
uncommon: Mazda | Renault | Chevrolet | Subaru | Lexus | Land Rover | Cadillac | Peugeot | Lotus | Jeep | Opel | Alfa Romeo | BYD | Mini | Dodge | SAIC | Citroen | Maserati | Suzuki | Maruti Suzuki | Bentley | Fiat | Koenigsegg | Buick | Zeekr | Volvo | Pagani | Dacia | Lada | Mitsubishi | XPeng | Lincoln | Isuzu | Smart | GMC | Ram | Acura | Lancia | Infiniti | SEAT | Hummer
rare: Daihatsu | Alpine | TVR | Lynk & Co | Gordon Murray | Chrysler | Abarth | Li Auto | Morgan | De Tomaso | Hongqi | Genesis | Vauxhall | Noble | Rolls-Royce | Borgward | Caterham | Skoda | Zenvo | Venturi | Wuling | Spyker | Ariel | DS | Holden | Tata | SSC | NIO | Cupra | Lucid | Hennessey | Mahindra | Haval | SsangYong | Rimac

[car-brands-1 #4] Name a British or German car brand.
uncommon: Aston Martin | Maybach | Land Rover | Lotus | Opel | Mini | Bentley | Smart | Trabant | TVR | Gordon Murray | Morgan
rare: Austin | Rover | Morris | Vauxhall | Noble | Wartburg | Rolls-Royce | Borgward | Caterham | Ariel | Triumph

[car-brands-1 #5] Name a car brand that isn't Asian.
uncommon: Jeep | Saab | Opel | Alfa Romeo | Mini | Dodge | Citroen | Maserati | Bentley | Fiat | Koenigsegg | Buick | Volvo | Pontiac | Oldsmobile | Edsel | Pagani | Dacia | Lada | AMC | Lincoln | Smart | GMC | Ram | Yugo | Studebaker | Lancia | SEAT | Hummer | Saturn | Trabant | Mercury | Alpine | Packard | Plymouth | Fisker
rare: TVR | Gordon Murray | Chrysler | Abarth | Morgan | Hudson | De Tomaso | Austin | Rover | Simca | Morris | Vauxhall | Noble | Wartburg | Rolls-Royce | Talbot | Borgward | Caterham | Skoda | Zenvo | Venturi | Spyker | Ariel | Triumph | DS | Holden | SSC | Cupra | DeLorean | Lucid | Hennessey | Rimac

[car-brands-2 #1] Name a car brand.
uncommon: Cadillac | Peugeot | Lotus | Jeep | Saab | Opel | Alfa Romeo | BYD | Mini | Dodge | SAIC | Citroen | Maserati | Suzuki | Maruti Suzuki | Bentley | Fiat | Koenigsegg | Buick | Zeekr | Volvo | Pontiac | Oldsmobile | Edsel | Pagani | Dacia | Lada | Mitsubishi | AMC | Scion | XPeng | Lincoln | Isuzu | Smart | GMC | Ram | Acura | Yugo | Studebaker | Lancia | Infiniti | Datsun | SEAT | Hummer | Saturn | Trabant | Daihatsu | Mercury | Alpine | Packard | Plymouth
rare: Fisker | TVR | Lynk & Co | Gordon Murray | Daewoo | Chrysler | Abarth | Li Auto | Morgan | Hudson | De Tomaso | Hongqi | Austin | Rover | Simca | Morris | Genesis | Vauxhall | Noble | Wartburg | Rolls-Royce | Talbot | Borgward | Caterham | Skoda | Zenvo | Venturi | Wuling | Spyker | Ariel | Triumph | DS | Holden | Tata | SSC | NIO | Cupra | DeLorean | Lucid | Hennessey | Mahindra | Haval | SsangYong | Rimac

[car-brands-2 #2] Name an Asian or American car brand.
uncommon: Cadillac | Jeep | BYD | Dodge | SAIC | Suzuki | Maruti Suzuki | Buick | Zeekr | Pontiac | Oldsmobile | Edsel | Mitsubishi | AMC | Scion | XPeng | Lincoln | Isuzu | GMC | Ram | Acura | Studebaker | Infiniti | Datsun | Hummer | Saturn
rare: Daihatsu | Mercury | Packard | Plymouth | Fisker | Lynk & Co | Daewoo | Chrysler | Li Auto | Hudson | Hongqi | Genesis | Wuling | Tata | SSC | NIO | DeLorean | Lucid | Hennessey | Mahindra | Haval | SsangYong

[car-brands-2 #3] Name an Asian car brand.
uncommon: Mazda | Subaru | Lexus | BYD | SAIC | Suzuki | Maruti Suzuki | Zeekr | Mitsubishi | Scion | XPeng | Isuzu | Acura | Infiniti
rare: Datsun | Daihatsu | Lynk & Co | Daewoo | Li Auto | Hongqi | Genesis | Wuling | Tata | NIO | Mahindra | Haval | SsangYong

[car-brands-2 #4] Name a car brand that isn't European.
uncommon: Cadillac | Jeep | BYD | Dodge | SAIC | Suzuki | Maruti Suzuki | Buick | Zeekr | Pontiac | Oldsmobile | Edsel | Mitsubishi | AMC | Scion | XPeng | Lincoln | Isuzu | GMC | Ram | Acura | Studebaker | Infiniti | Datsun | Hummer | Saturn
rare: Daihatsu | Mercury | Packard | Plymouth | Fisker | Lynk & Co | Daewoo | Chrysler | Li Auto | Hudson | Hongqi | Genesis | Wuling | Holden | Tata | SSC | NIO | DeLorean | Lucid | Hennessey | Mahindra | Haval | SsangYong

[car-brands-2 #5] Name a European car brand that still sells new cars.
uncommon: Maybach | Renault | Land Rover | Peugeot | Lotus | Opel | Alfa Romeo | Mini | Citroen | Maserati | Bentley | Fiat | Koenigsegg | Volvo | Pagani | Dacia | Lada | Smart | Lancia | SEAT | Alpine
rare: TVR | Gordon Murray | Abarth | Morgan | De Tomaso | Vauxhall | Noble | Rolls-Royce | Borgward | Caterham | Skoda | Zenvo | Venturi | Spyker | Ariel | DS | Cupra | Rimac

[car-brands-3 #1] Name a car brand.
uncommon: Cadillac | Peugeot | Lotus | Jeep | Saab | Opel | Alfa Romeo | BYD | Mini | Dodge | SAIC | Citroen | Maserati | Suzuki | Maruti Suzuki | Bentley | Fiat | Koenigsegg | Buick | Zeekr | Volvo | Pontiac | Oldsmobile | Edsel | Pagani | Dacia | Lada | Mitsubishi | AMC | Scion | XPeng | Lincoln | Isuzu | Smart | GMC | Ram | Acura | Yugo | Studebaker | Lancia | Infiniti | Datsun | SEAT | Hummer | Saturn | Trabant | Daihatsu | Mercury | Alpine | Packard | Plymouth
rare: Fisker | TVR | Lynk & Co | Gordon Murray | Daewoo | Chrysler | Abarth | Li Auto | Morgan | Hudson | De Tomaso | Hongqi | Austin | Rover | Simca | Morris | Genesis | Vauxhall | Noble | Wartburg | Rolls-Royce | Talbot | Borgward | Caterham | Skoda | Zenvo | Venturi | Wuling | Spyker | Ariel | Triumph | DS | Holden | Tata | SSC | NIO | Cupra | DeLorean | Lucid | Hennessey | Mahindra | Haval | SsangYong | Rimac

[car-brands-3 #2] Name a car brand that isn't American.
uncommon: Subaru | Lexus | Land Rover | Peugeot | Lotus | Saab | Opel | Alfa Romeo | BYD | Mini | SAIC | Citroen | Maserati | Suzuki | Maruti Suzuki | Bentley | Fiat | Koenigsegg | Zeekr | Volvo | Pagani | Dacia | Lada | Mitsubishi | Scion | XPeng | Isuzu | Smart | Acura | Yugo | Lancia | Infiniti | Datsun | SEAT | Trabant | Daihatsu | Alpine | TVR | Lynk & Co | Gordon Murray
rare: Daewoo | Abarth | Li Auto | Morgan | De Tomaso | Hongqi | Austin | Rover | Simca | Morris | Genesis | Vauxhall | Noble | Wartburg | Rolls-Royce | Talbot | Borgward | Caterham | Skoda | Zenvo | Venturi | Wuling | Spyker | Ariel | Triumph | DS | Holden | Tata | NIO | Cupra | Mahindra | Haval | SsangYong | Rimac

[car-brands-3 #3] Name a British, Italian or French car brand.
uncommon: Lotus | Alfa Romeo | Mini | Citroen | Maserati | Bentley | Fiat | Pagani | Lancia | Alpine | TVR | Gordon Murray | Abarth | Morgan | De Tomaso
rare: Austin | Rover | Simca | Morris | Vauxhall | Noble | Rolls-Royce | Talbot | Caterham | Venturi | Ariel | Triumph | DS

[car-brands-3 #4] Name a European car brand.
uncommon: Peugeot | Lotus | Saab | Opel | Alfa Romeo | Mini | Citroen | Maserati | Bentley | Fiat | Koenigsegg | Volvo | Pagani | Dacia | Lada | Smart | Yugo | Lancia | SEAT | Trabant | Alpine | TVR | Gordon Murray | Abarth | Morgan
rare: De Tomaso | Austin | Rover | Simca | Morris | Vauxhall | Noble | Wartburg | Rolls-Royce | Talbot | Borgward | Caterham | Skoda | Zenvo | Venturi | Spyker | Ariel | Triumph | DS | Cupra | Rimac

[car-brands-3 #5] Name an Asian or American car brand.
uncommon: Cadillac | Jeep | BYD | Dodge | SAIC | Suzuki | Maruti Suzuki | Buick | Zeekr | Pontiac | Oldsmobile | Edsel | Mitsubishi | AMC | Scion | XPeng | Lincoln | Isuzu | GMC | Ram | Acura | Studebaker | Infiniti | Datsun | Hummer | Saturn
rare: Daihatsu | Mercury | Packard | Plymouth | Fisker | Lynk & Co | Daewoo | Chrysler | Li Auto | Hudson | Hongqi | Genesis | Wuling | Tata | SSC | NIO | DeLorean | Lucid | Hennessey | Mahindra | Haval | SsangYong
`;
export default tiers;
