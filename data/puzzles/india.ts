import { defineCategory } from "./build";
import tiers from "../tiers/india";

// Tags: st = state, ut = union territory, ne = northeastern state, ss = one of the Seven
// Sisters, so = southern state or UT, cs = state on the coast, hi = Hindi-speaking state or UT,
// nb = borders Nepal or Bhutan, cy = city, cp = state or UT capital, mh / rj / up / tn / gj =
// city in Maharashtra / Rajasthan / Uttar Pradesh / Tamil Nadu / Gujarat, kk = city in Kerala or
// Karnataka, sth = city in the five southern states
const data = `
# States
st so cs: Andhra Pradesh
st so cs: Karnataka
st so cs: Kerala
st so cs: Tamil Nadu
st so: Telangana
st ne ss nb: Arunachal Pradesh
st ne ss nb: Assam
st ne ss: Manipur
st ne ss: Meghalaya
st ne ss: Mizoram
st ne ss: Nagaland
st ne ss: Tripura
st ne nb: Sikkim
st hi: Chhattisgarh
st hi: Haryana
st hi: Himachal Pradesh
st hi: Jharkhand
st hi: Madhya Pradesh
st hi: Rajasthan
st hi nb: Bihar
st hi nb: Uttar Pradesh
st hi nb: Uttarakhand
st cs: Goa
st cs: Gujarat
st cs: Maharashtra
st cs: Odisha | Orissa
st cs nb: West Bengal | Bengal
st: Punjab
# Union territories
ut: Andaman and Nicobar Islands | Andaman Islands
ut: Dadra and Nagar Haveli and Daman and Diu
ut: Jammu and Kashmir | Kashmir
ut: Ladakh
ut: Lakshadweep
ut so: Puducherry | Pondicherry
ut hi cy cp: Chandigarh
ut hi: Delhi | NCT of Delhi
# Cities
cy cp: New Delhi
cy cp: Itanagar
cy cp: Dispur
cy cp: Patna
cy cp: Raipur
cy cp: Panaji | Panjim
cy cp gj: Gandhinagar
cy cp: Shimla
cy cp: Ranchi
cy cp: Bhopal
cy cp: Imphal
cy cp: Shillong
cy cp: Aizawl
cy cp: Kohima
cy cp: Bhubaneswar
cy cp: Gangtok
cy cp: Agartala
cy cp: Dehradun
cy cp: Kolkata | Calcutta
cy cp sth: Amaravati
cy cp: Port Blair | Sri Vijaya Puram
cy cp: Kavaratti
cy cp: Srinagar
cy cp: Jammu
cy cp: Leh
cy cp mh: Mumbai | Bombay
cy mh: Pune | Poona
cy mh: Nagpur
cy mh: Nashik
cy mh: Aurangabad | Chhatrapati Sambhajinagar
cy mh: Kolhapur
cy mh: Solapur
cy mh: Thane
cy mh: Navi Mumbai
cy cp rj: Jaipur
cy rj: Jodhpur
cy rj: Udaipur
cy rj: Ajmer
cy rj: Pushkar
cy rj: Jaisalmer
cy rj: Bikaner
cy rj: Kota
cy cp up: Lucknow
cy up: Kanpur
cy up: Agra
cy up: Varanasi | Banaras | Benares | Kashi
cy up: Noida
cy up: Ghaziabad
cy up: Meerut
cy up: Prayagraj | Allahabad
cy up: Mathura
cy up: Vrindavan
cy up: Ayodhya
cy up: Gorakhpur
cy cp tn sth: Chennai | Madras
cy tn sth: Coimbatore
cy tn sth: Madurai
cy tn sth: Salem
cy tn sth: Tiruchirappalli | Trichy
cy tn sth: Vellore
cy tn sth: Ooty | Udhagamandalam
cy tn sth: Kanyakumari
cy tn sth: Rameswaram
cy cp kk sth: Thiruvananthapuram | Trivandrum
cy cp kk sth: Bengaluru | Bangalore
cy kk sth: Kochi | Cochin
cy kk sth: Kozhikode | Calicut
cy kk sth: Thrissur
cy kk sth: Alappuzha | Alleppey
cy kk sth: Munnar
cy kk sth: Mysuru | Mysore
cy kk sth: Mangaluru | Mangalore
cy kk sth: Hubballi | Hubli
cy kk sth: Belagavi | Belgaum
cy cp sth: Hyderabad
cy sth: Visakhapatnam | Vizag
cy sth: Vijayawada
cy sth: Warangal
cy sth: Tirupati
cy gj: Ahmedabad
cy gj: Surat
cy gj: Vadodara | Baroda
cy gj: Rajkot
cy gj: Bhavnagar
cy gj: Jamnagar
cy gj: Dwarka
cy: Indore
cy: Gwalior
cy: Jabalpur
cy: Ujjain
cy: Ludhiana
cy: Amritsar
cy: Jalandhar
cy: Gurugram | Gurgaon
cy: Faridabad
cy: Rishikesh
cy: Haridwar
cy: Nainital
cy: Guwahati
cy: Darjeeling
cy: Siliguri
cy: Howrah
cy: Dhanbad
cy: Jamshedpur
cy: Cuttack
cy: Puri
cy: Rourkela
cy: Bhilai
cy: Margao
cy: Gaya | Bodh Gaya
cy: Silvassa
cy: Daman
cy: Manali
cy: Dharamshala
`;

export const india = defineCategory({
  slug: "india",
  name: "India: States & Cities",
  data,
  tiers,
  sets: [
    [
      ["*", "Name an Indian state, union territory or city."],
      ["st,ut", "Name an Indian state or union territory."],
      ["cy", "Name an Indian city."],
      ["cp", "Name the capital city of an Indian state or union territory."],
      ["cy -sth", "Name an Indian city outside the five southern states."],
      ["ne", "Name a northeastern Indian state."],
      ["nb", "Name an Indian state that borders Nepal or Bhutan."],
    ],
    [
      ["*", "Name an Indian state, union territory or city."],
      ["cy", "Name an Indian city."],
      ["cy -cp", "Name an Indian city that isn't a state or union territory capital."],
      ["cp", "Name the capital city of an Indian state or union territory."],
      ["-st", "Name an Indian city or union territory (not a state)."],
      ["up", "Name a city in Uttar Pradesh."],
      ["mh", "Name a city in Maharashtra."],
    ],
    [
      ["*", "Name an Indian state, union territory or city."],
      ["cy -sth", "Name an Indian city outside the five southern states."],
      ["cp", "Name the capital city of an Indian state or union territory."],
      ["st,ut", "Name an Indian state or union territory."],
      ["cy -cp", "Name an Indian city that isn't a state or union territory capital."],
      ["tn", "Name a city in Tamil Nadu."],
      ["kk", "Name a city in Kerala or Karnataka."],
    ],
  ],
});
