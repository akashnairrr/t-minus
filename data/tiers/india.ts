// Answer tiers for the scored prompts (see data/puzzles/build.ts). Drafted from Wikipedia page
// views by scripts/tiers.ts, then edited by hand. Answers not listed are obvious.
const tiers = `
[india-1 #1] Name an Indian state, union territory or city.
uncommon: Nagaland | Jaipur | Manipur | Lakshadweep | Chhattisgarh | Puducherry | Mizoram | Ayodhya | Thiruvananthapuram | Prayagraj | Agra | Kochi | Tripura | Gurugram | Visakhapatnam | Aurangabad | Mysuru | Dehradun | Coimbatore | Nagpur | Amritsar | Srinagar | Vadodara | Amaravati | Shimla | Bhopal | Daman | Noida | Madurai | Indore | Udaipur | Kanpur | Kozhikode | Gorakhpur | Guwahati | Bhubaneswar | Rishikesh | Dadra and Nagar Haveli and Daman and Diu | Ooty | Patna | Jodhpur | Jamshedpur | Surat | Port Blair | Vijayawada | Mangaluru | Faridabad | Kanyakumari | Leh | Dharamshala | Meerut | Ranchi | Shillong | Ghaziabad | Ujjain | Gwalior | Vrindavan | Tirupati | Navi Mumbai | Tiruchirappalli
rare: Dwarka | Mathura | Jammu | Rameswaram | Nashik | Siliguri | Jaisalmer | Haridwar | Ludhiana | Jamnagar | Cuttack | Jabalpur | Pushkar | Nainital | Aizawl | Belagavi | Gangtok | Jalandhar | Gandhinagar | Thrissur | Kota | Kolhapur | Munnar | Alappuzha | Dhanbad | Rourkela | Raipur | Solapur | Thane | Vellore | Ajmer | Panaji | Bikaner | Rajkot | Agartala | Kohima | Salem | Warangal | Itanagar | Howrah | Hubballi | Imphal | Gaya | Bhilai | Silvassa | Bhavnagar | Dispur | Puri | Kavaratti | Margao | Jammu and Kashmir | Manali

[india-1 #2] Name an Indian state or union territory.
uncommon: Andaman and Nicobar Islands | West Bengal | Rajasthan | Arunachal Pradesh | Bihar | Ladakh | Punjab | Telangana | Sikkim | Assam | Himachal Pradesh | Madhya Pradesh | Odisha | Uttarakhand
rare: Chandigarh | Meghalaya | Haryana | Jharkhand | Nagaland | Manipur | Lakshadweep | Chhattisgarh | Puducherry | Mizoram | Tripura | Dadra and Nagar Haveli and Daman and Diu | Jammu and Kashmir

[india-1 #3] Name an Indian city.
uncommon: Shimla | Bhopal | Daman | Noida | Madurai | Indore | Udaipur | Kanpur | Kozhikode | Gorakhpur | Guwahati | Bhubaneswar | Rishikesh | Ooty | Patna | Jodhpur | Jamshedpur | Surat | Port Blair | Vijayawada | Mangaluru | Faridabad | Kanyakumari | Leh | Dharamshala | Meerut | Ranchi | Shillong | Ghaziabad | Ujjain | Gwalior | Vrindavan | Tirupati | Navi Mumbai | Tiruchirappalli | Dwarka | Mathura | Jammu | Rameswaram | Nashik | Siliguri | Jaisalmer | Haridwar | Ludhiana | Jamnagar | Cuttack
rare: Jabalpur | Pushkar | Nainital | Aizawl | Belagavi | Gangtok | Jalandhar | Gandhinagar | Thrissur | Kota | Kolhapur | Munnar | Alappuzha | Dhanbad | Rourkela | Raipur | Solapur | Thane | Vellore | Ajmer | Panaji | Bikaner | Rajkot | Agartala | Kohima | Salem | Warangal | Itanagar | Howrah | Hubballi | Imphal | Gaya | Bhilai | Silvassa | Bhavnagar | Dispur | Puri | Kavaratti | Margao | Manali

[india-1 #4] Name the capital city of an Indian state or union territory.
uncommon: Jaipur | Thiruvananthapuram | Dehradun | Srinagar | Amaravati | Shimla | Bhopal | Bhubaneswar | Patna | Port Blair | Leh | Ranchi | Shillong
rare: Jammu | Aizawl | Gangtok | Gandhinagar | Raipur | Panaji | Agartala | Kohima | Itanagar | Imphal | Dispur | Kavaratti

[india-1 #5] Name an Indian city outside the five southern states.
uncommon: Daman | Noida | Indore | Udaipur | Kanpur | Gorakhpur | Guwahati | Bhubaneswar | Rishikesh | Patna | Jodhpur | Jamshedpur | Surat | Port Blair | Faridabad | Leh | Dharamshala | Meerut | Ranchi | Shillong | Ghaziabad | Ujjain | Gwalior | Vrindavan | Navi Mumbai | Dwarka | Mathura | Jammu | Nashik | Siliguri | Jaisalmer | Haridwar | Ludhiana | Jamnagar | Cuttack | Jabalpur
rare: Pushkar | Nainital | Aizawl | Gangtok | Jalandhar | Gandhinagar | Kota | Kolhapur | Dhanbad | Rourkela | Raipur | Solapur | Thane | Ajmer | Panaji | Bikaner | Rajkot | Agartala | Kohima | Itanagar | Howrah | Imphal | Gaya | Bhilai | Silvassa | Bhavnagar | Dispur | Puri | Kavaratti | Margao | Manali

[india-2 #1] Name an Indian state, union territory or city.
uncommon: Nagaland | Jaipur | Manipur | Lakshadweep | Chhattisgarh | Puducherry | Mizoram | Ayodhya | Thiruvananthapuram | Prayagraj | Agra | Kochi | Tripura | Gurugram | Visakhapatnam | Aurangabad | Mysuru | Dehradun | Coimbatore | Nagpur | Amritsar | Srinagar | Vadodara | Amaravati | Shimla | Bhopal | Daman | Noida | Madurai | Indore | Udaipur | Kanpur | Kozhikode | Gorakhpur | Guwahati | Bhubaneswar | Rishikesh | Dadra and Nagar Haveli and Daman and Diu | Ooty | Patna | Jodhpur | Jamshedpur | Surat | Port Blair | Vijayawada | Mangaluru | Faridabad | Kanyakumari | Leh | Dharamshala | Meerut | Ranchi | Shillong | Ghaziabad | Ujjain | Gwalior | Vrindavan | Tirupati | Navi Mumbai | Tiruchirappalli
rare: Dwarka | Mathura | Jammu | Rameswaram | Nashik | Siliguri | Jaisalmer | Haridwar | Ludhiana | Jamnagar | Cuttack | Jabalpur | Pushkar | Nainital | Aizawl | Belagavi | Gangtok | Jalandhar | Gandhinagar | Thrissur | Kota | Kolhapur | Munnar | Alappuzha | Dhanbad | Rourkela | Raipur | Solapur | Thane | Vellore | Ajmer | Panaji | Bikaner | Rajkot | Agartala | Kohima | Salem | Warangal | Itanagar | Howrah | Hubballi | Imphal | Gaya | Bhilai | Silvassa | Bhavnagar | Dispur | Puri | Kavaratti | Margao | Jammu and Kashmir | Manali

[india-2 #2] Name an Indian city.
uncommon: Shimla | Bhopal | Daman | Noida | Madurai | Indore | Udaipur | Kanpur | Kozhikode | Gorakhpur | Guwahati | Bhubaneswar | Rishikesh | Ooty | Patna | Jodhpur | Jamshedpur | Surat | Port Blair | Vijayawada | Mangaluru | Faridabad | Kanyakumari | Leh | Dharamshala | Meerut | Ranchi | Shillong | Ghaziabad | Ujjain | Gwalior | Vrindavan | Tirupati | Navi Mumbai | Tiruchirappalli | Dwarka | Mathura | Jammu | Rameswaram | Nashik | Siliguri | Jaisalmer | Haridwar | Ludhiana | Jamnagar | Cuttack
rare: Jabalpur | Pushkar | Nainital | Aizawl | Belagavi | Gangtok | Jalandhar | Gandhinagar | Thrissur | Kota | Kolhapur | Munnar | Alappuzha | Dhanbad | Rourkela | Raipur | Solapur | Thane | Vellore | Ajmer | Panaji | Bikaner | Rajkot | Agartala | Kohima | Salem | Warangal | Itanagar | Howrah | Hubballi | Imphal | Gaya | Bhilai | Silvassa | Bhavnagar | Dispur | Puri | Kavaratti | Margao | Manali

[india-2 #3] Name an Indian city that isn't a state or union territory capital.
uncommon: Kanpur | Kozhikode | Gorakhpur | Guwahati | Rishikesh | Ooty | Jodhpur | Jamshedpur | Surat | Vijayawada | Mangaluru | Faridabad | Kanyakumari | Dharamshala | Meerut | Ghaziabad | Ujjain | Gwalior | Vrindavan | Tirupati | Navi Mumbai | Tiruchirappalli | Dwarka | Mathura | Rameswaram | Nashik | Siliguri | Jaisalmer | Haridwar | Ludhiana | Jamnagar | Cuttack | Jabalpur
rare: Pushkar | Nainital | Belagavi | Jalandhar | Thrissur | Kota | Kolhapur | Munnar | Alappuzha | Dhanbad | Rourkela | Solapur | Thane | Vellore | Ajmer | Bikaner | Rajkot | Salem | Warangal | Howrah | Hubballi | Gaya | Bhilai | Silvassa | Bhavnagar | Puri | Margao | Manali

[india-2 #4] Name the capital city of an Indian state or union territory.
uncommon: Jaipur | Thiruvananthapuram | Dehradun | Srinagar | Amaravati | Shimla | Bhopal | Bhubaneswar | Patna | Port Blair | Leh | Ranchi | Shillong
rare: Jammu | Aizawl | Gangtok | Gandhinagar | Raipur | Panaji | Agartala | Kohima | Itanagar | Imphal | Dispur | Kavaratti

[india-2 #5] Name an Indian city or union territory (not a state).
uncommon: Srinagar | Vadodara | Amaravati | Shimla | Bhopal | Daman | Noida | Madurai | Indore | Udaipur | Kanpur | Kozhikode | Gorakhpur | Guwahati | Bhubaneswar | Rishikesh | Dadra and Nagar Haveli and Daman and Diu | Ooty | Patna | Jodhpur | Jamshedpur | Surat | Port Blair | Vijayawada | Mangaluru | Faridabad | Kanyakumari | Leh | Dharamshala | Meerut | Ranchi | Shillong | Ghaziabad | Ujjain | Gwalior | Vrindavan | Tirupati | Navi Mumbai | Tiruchirappalli | Dwarka | Mathura | Jammu | Rameswaram | Nashik | Siliguri | Jaisalmer | Haridwar | Ludhiana | Jamnagar
rare: Cuttack | Jabalpur | Pushkar | Nainital | Aizawl | Belagavi | Gangtok | Jalandhar | Gandhinagar | Thrissur | Kota | Kolhapur | Munnar | Alappuzha | Dhanbad | Rourkela | Raipur | Solapur | Thane | Vellore | Ajmer | Panaji | Bikaner | Rajkot | Agartala | Kohima | Salem | Warangal | Itanagar | Howrah | Hubballi | Imphal | Gaya | Bhilai | Silvassa | Bhavnagar | Dispur | Puri | Kavaratti | Margao | Jammu and Kashmir | Manali

[india-3 #1] Name an Indian state, union territory or city.
uncommon: Nagaland | Jaipur | Manipur | Lakshadweep | Chhattisgarh | Puducherry | Mizoram | Ayodhya | Thiruvananthapuram | Prayagraj | Agra | Kochi | Tripura | Gurugram | Visakhapatnam | Aurangabad | Mysuru | Dehradun | Coimbatore | Nagpur | Amritsar | Srinagar | Vadodara | Amaravati | Shimla | Bhopal | Daman | Noida | Madurai | Indore | Udaipur | Kanpur | Kozhikode | Gorakhpur | Guwahati | Bhubaneswar | Rishikesh | Dadra and Nagar Haveli and Daman and Diu | Ooty | Patna | Jodhpur | Jamshedpur | Surat | Port Blair | Vijayawada | Mangaluru | Faridabad | Kanyakumari | Leh | Dharamshala | Meerut | Ranchi | Shillong | Ghaziabad | Ujjain | Gwalior | Vrindavan | Tirupati | Navi Mumbai | Tiruchirappalli
rare: Dwarka | Mathura | Jammu | Rameswaram | Nashik | Siliguri | Jaisalmer | Haridwar | Ludhiana | Jamnagar | Cuttack | Jabalpur | Pushkar | Nainital | Aizawl | Belagavi | Gangtok | Jalandhar | Gandhinagar | Thrissur | Kota | Kolhapur | Munnar | Alappuzha | Dhanbad | Rourkela | Raipur | Solapur | Thane | Vellore | Ajmer | Panaji | Bikaner | Rajkot | Agartala | Kohima | Salem | Warangal | Itanagar | Howrah | Hubballi | Imphal | Gaya | Bhilai | Silvassa | Bhavnagar | Dispur | Puri | Kavaratti | Margao | Jammu and Kashmir | Manali

[india-3 #2] Name an Indian city outside the five southern states.
uncommon: Daman | Noida | Indore | Udaipur | Kanpur | Gorakhpur | Guwahati | Bhubaneswar | Rishikesh | Patna | Jodhpur | Jamshedpur | Surat | Port Blair | Faridabad | Leh | Dharamshala | Meerut | Ranchi | Shillong | Ghaziabad | Ujjain | Gwalior | Vrindavan | Navi Mumbai | Dwarka | Mathura | Jammu | Nashik | Siliguri | Jaisalmer | Haridwar | Ludhiana | Jamnagar | Cuttack | Jabalpur
rare: Pushkar | Nainital | Aizawl | Gangtok | Jalandhar | Gandhinagar | Kota | Kolhapur | Dhanbad | Rourkela | Raipur | Solapur | Thane | Ajmer | Panaji | Bikaner | Rajkot | Agartala | Kohima | Itanagar | Howrah | Imphal | Gaya | Bhilai | Silvassa | Bhavnagar | Dispur | Puri | Kavaratti | Margao | Manali

[india-3 #3] Name the capital city of an Indian state or union territory.
uncommon: Jaipur | Thiruvananthapuram | Dehradun | Srinagar | Amaravati | Shimla | Bhopal | Bhubaneswar | Patna | Port Blair | Leh | Ranchi | Shillong
rare: Jammu | Aizawl | Gangtok | Gandhinagar | Raipur | Panaji | Agartala | Kohima | Itanagar | Imphal | Dispur | Kavaratti

[india-3 #4] Name an Indian state or union territory.
uncommon: Andaman and Nicobar Islands | West Bengal | Rajasthan | Arunachal Pradesh | Bihar | Ladakh | Punjab | Telangana | Sikkim | Assam | Himachal Pradesh | Madhya Pradesh | Odisha | Uttarakhand
rare: Chandigarh | Meghalaya | Haryana | Jharkhand | Nagaland | Manipur | Lakshadweep | Chhattisgarh | Puducherry | Mizoram | Tripura | Dadra and Nagar Haveli and Daman and Diu | Jammu and Kashmir

[india-3 #5] Name an Indian city that isn't a state or union territory capital.
uncommon: Kanpur | Kozhikode | Gorakhpur | Guwahati | Rishikesh | Ooty | Jodhpur | Jamshedpur | Surat | Vijayawada | Mangaluru | Faridabad | Kanyakumari | Dharamshala | Meerut | Ghaziabad | Ujjain | Gwalior | Vrindavan | Tirupati | Navi Mumbai | Tiruchirappalli | Dwarka | Mathura | Rameswaram | Nashik | Siliguri | Jaisalmer | Haridwar | Ludhiana | Jamnagar | Cuttack | Jabalpur
rare: Pushkar | Nainital | Belagavi | Jalandhar | Thrissur | Kota | Kolhapur | Munnar | Alappuzha | Dhanbad | Rourkela | Solapur | Thane | Vellore | Ajmer | Bikaner | Rajkot | Salem | Warangal | Howrah | Hubballi | Gaya | Bhilai | Silvassa | Bhavnagar | Puri | Margao | Manali
`;
export default tiers;
