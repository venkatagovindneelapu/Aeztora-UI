export type Card = { id: string; night: number; place: string; date: string; photo: string; alt: string; text: string; stamp: string }

/** Sample story and photos. Put your own in their place. */
export const cards: Card[] = [
  { id: "needles", night: 12, place: "Needle Pass", date: "14 April", photo: "tent", alt: "Blue and green tent below sharp grey rocks", stamp: "pine-2", text: "First week up high. Otis put it up in four minutes with gloves on. I timed him. He says the gloves were mine." },
  { id: "forest", night: 58, place: "Lower Aune", date: "30 May", photo: "forest", alt: "River between tall pine trees in the mist", stamp: "pine-4", text: "Eleven days of rain. The floor is dry. We are not, but that is because of the river and not because of you." },
  { id: "geiran", night: 131, place: "Hollefjord", date: "11 August", photo: "fjord", alt: "Deep green valley with a fjord and a waterfall", stamp: "sail-1", text: "A sheep walked through one of the lines. The line held. The sheep was fine. We sewed the loop back with fishing thread." },
  { id: "dunes", night: 204, place: "Erg Sahal", date: "23 October", photo: "dunes", alt: "Orange sand dune under a pale sky", stamp: "pine-3", text: "42 degrees by day, 3 at night. Sand in both zips. One of them now only listens to Otis. Please send one zip." },
  { id: "ridge", night: 300, place: "Col de Varn", date: "27 January", photo: "ridge", alt: "Sun going down behind a ridge above a misty valley", stamp: "moon", text: "Your zip came by helicopter with the cheese. Night 300, same tent. We will bring it home so you can look at it." },
]
export const goal = 365
