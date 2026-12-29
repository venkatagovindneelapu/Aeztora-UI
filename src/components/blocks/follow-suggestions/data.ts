/** Sample photos and people. Put your own in their place. */
export interface Suggestion {
  name: string
  line: string
  place: string
  photos: [string, string, string]
  why: string
  /** People you follow who follow them too. */
  shared: string[]
}

export const suggestions: Suggestion[] = [
  { name: "Siobhan Keel", line: "Sails alone and photographs from inside the wave.", place: "Stray Point", photos: ["wave", "sail-2", "storm"], why: "Desmond and 13 others follow her", shared: ["Desmond Pryce", "Joris Bakker"] },
  { name: "Mira Tanaka", line: "Sharpens knives, builds stools, lives on a boat.", place: "Little Auk", photos: ["knife", "stool", "marina"], why: "Rosa and Leo follow her", shared: ["Rosa Adeyemi", "Leo Marsh"] },
  { name: "Gustav Ahlgren", line: "Mends the clocks nobody else wants to touch.", place: "Ormsay", photos: ["movement", "barometer", "spiral-stairs"], why: "You both follow Boat repair", shared: ["Desmond Pryce"] },
  { name: "Astrid Moen", line: "Swims in every lake that lets her.", place: "Lake Varrin", photos: ["lake", "tent", "fjord"], why: "Owen and 6 others follow her", shared: ["Owen Tarrant", "Leo Marsh"] },
  { name: "Grace Lim", line: "Soap, candles and a kitchen that smells of both.", place: "Kelder Bay", photos: ["soap", "candle", "still-3"], why: "She lives 2 km from you", shared: ["Esther Vane"] },
  { name: "Leo Marsh", line: "Carries a coffee grinder up mountains.", place: "Kelder Ridge", photos: ["grinder", "stove", "gas"], why: "Owen and Astrid follow him", shared: ["Owen Tarrant", "Astrid Moen"] },
  { name: "Joris Bakker", line: "Lighthouses, mostly at night, mostly in the rain.", place: "Stray Point", photos: ["lighthouse-night", "lens", "island"], why: "You liked nine of his photos", shared: ["Siobhan Keel"] },
  { name: "Ben Okoro", line: "Builds small boats for small rivers.", place: "The long shed", photos: ["hull", "harbour", "brush"], why: "He is in your boat club", shared: ["Desmond Pryce"] },
]
