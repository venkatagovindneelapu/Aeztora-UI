import { samplePhoto } from "@/lib/sample-photos"

export type Term = {
  id: string
  word: string
  /** One plain sentence or two. Words in [brackets] lead to their own entry. */
  text: string
  photo?: string
  alt?: string
}

/** Sample photos. Put your own in their place. */
export const terms: Term[] = [
  { id: "abeam", word: "Abeam", text: "Right beside the boat, at a corner of ninety degrees to the [keel]." },
  { id: "backing", word: "Backing", text: "The wind turns against the clock, say from west to south. Often the first sign of a [gale]. The other way round it is [veering]." },
  { id: "barometer", word: "Barometer", text: "Shows how heavy the air is. The number matters less than how fast it falls.", photo: samplePhoto("barometer"), alt: "A brass barometer on a dark wall" },
  { id: "buoy", word: "Buoy", text: "A floating sign on a chain. Its colour says on which side to pass it.", photo: samplePhoto("buoy"), alt: "A yellow buoy with a tower in choppy water" },
  { id: "draught", word: "Draught", text: "How deep the boat sits in the water. Know yours before you look at the [neap] table." },
  { id: "ebb", word: "Ebb", text: "The hours in which the water goes out. In a narrow [sound] it can be faster than you row." },
  { id: "fathom", word: "Fathom", text: "Two arms stretched wide: 1.83 metres. Old charts still count in it." },
  { id: "fetch", word: "Fetch", text: "The distance the wind has blown over open water. More fetch, bigger waves." },
  { id: "gale", word: "Gale", text: "Force eight and up, 62 kilometres an hour. Foam lies in streaks and people hold on to things.", photo: samplePhoto("storm"), alt: "Waves breaking over a harbour wall with a lighthouse" },
  { id: "halyard", word: "Halyard", text: "The rope that pulls a sail up. If it rattles against the mast at night, it is yours and the harbour hates you." },
  { id: "hull", word: "Hull", text: "The body of the boat, without mast, engine or good intentions.", photo: samplePhoto("hull"), alt: "A person working inside an open wooden hull" },
  { id: "keel", word: "Keel", text: "The backbone under the [hull]. It keeps the boat upright and stops it from sliding sideways." },
  { id: "lee", word: "Lee", text: "The side the wind does not reach. A good place for lunch, a bad place to run out of water." },
  { id: "neap", word: "Neap", text: "The small tides after a half moon. High water is lower and low water is higher. See also [spring]." },
  { id: "reef", word: "Reef", text: "To make a sail smaller. Do it when you first think of it. The second time is too late." },
  { id: "slack", word: "Slack water", text: "The still half hour between flood and [ebb]. Bridges and narrow gates are planned around it." },
  { id: "sound", word: "Sound", text: "A wide strait between two pieces of land. As a verb, to measure how deep it is, in [fathom]s." },
  { id: "spring", word: "Spring tide", text: "The big tides after a full or a new moon. It has nothing to do with April. See also [neap].", photo: samplePhoto("low-tide"), alt: "Small boats lying on the sand of an empty harbour" },
  { id: "veering", word: "Veering", text: "The wind turns with the clock. The weather usually gets better. The opposite is [backing]." },
  { id: "windsock", word: "Windsock", text: "A cloth tube on a pole. Hanging down means calm, straight out means force six.", photo: samplePhoto("windsock"), alt: "A red and white windsock against clouds" },
  { id: "yaw", word: "Yaw", text: "When the bow swings from side to side and the course looks like handwriting." },
]

export const alphabet = [..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"]
