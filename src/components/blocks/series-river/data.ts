import { samplePhoto } from "@/lib/sample-photos"

export type Part = { km: number; place: string; title: string; text: string; opening: string; minutes: number; photo: string; alt: string; out?: string }

export const length = 148

// Sample photos. Put your own in their place.
export const parts: Part[] = [
  { km: 0, place: "Source", title: "A wet patch in a field", text: "Two farmers say the Ansel starts on their land. Both have put up a sign.", opening: "The river begins under a rusty bath tub. That is the first thing nobody tells you.", minutes: 9, photo: samplePhoto("lake"), alt: "Mountains above a still green lake" },
  { km: 17, place: "Upper Ansel", title: "The forest that floats", text: "For ninety years the river carried trees. The last raftsman still has his hook.", opening: "Joris keeps the hook over the television, because his wife will not have it over the bed.", minutes: 14, photo: samplePhoto("forest"), alt: "Pine trees on both sides of a narrow river" },
  { km: 41, place: "Hallin gorge", title: "Eleven metres in one night", text: "The flood of 1998, told by the five people who were on the bridge.", opening: "It did not sound like water. It sounded like furniture.", minutes: 21, photo: samplePhoto("fjord"), alt: "A river far below steep green mountains" },
  { km: 66, place: "Dorn", title: "The town that turned its back", text: "Dorn built its houses facing away from the river. Now it wants the view back.", opening: "In Dorn the kitchens look at the car park and the toilets look at the water.", minutes: 12, photo: samplePhoto("old-town"), alt: "Roofs and brick gables of an old town" },
  { km: 93, place: "Lock 7", title: "One hour with a lock keeper", text: "She lets nineteen boats through a day and has never been on one.", opening: "Hanneke opens the gate with her hip. The button has been broken since May.", minutes: 10, photo: samplePhoto("harbour"), alt: "Sailing boats along a canal between brick houses" },
  { km: 121, place: "The flats", title: "Whose mud is it?", text: "Birds, a port and three lawyers all want the same four kilometres.", opening: "", minutes: 16, photo: samplePhoto("low-tide"), alt: "Small boats lying on the sand at low tide", out: "14 January" },
  { km: 148, place: "Mouth", title: "Where it stops being a river", text: "We taste the water every hundred metres until it is the sea.", opening: "", minutes: 11, photo: samplePhoto("lighthouse"), alt: "A white lighthouse on rocks under a grey sky", out: "28 January" },
]
