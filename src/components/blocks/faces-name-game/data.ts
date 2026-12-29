export type Face = { name: string; job: string; line: string }

export const faces: Face[] = [
  { name: "Annika Roth", job: "Sings alto, teaches the little ones", line: "Annika teaches the little ones." },
  { name: "Leopold Marsh", job: "Tunes all eleven pianos", line: "Leopold tunes the pianos." },
  { name: "Chiara Fonti", job: "Runs the front desk", line: "Chiara runs the front desk." },
  { name: "Bastien Roux", job: "Counts the money", line: "Bastien counts the money." },
  { name: "Hana Yusof", job: "Records every concert", line: "Hana records the concerts." },
  { name: "Owen Pritt", job: "Drives the bus", line: "Owen drives the bus." },
  { name: "Freya Holm", job: "Teaches breathing, dives without a tank", line: "Freya dives without a tank." },
  { name: "Lewis Tan", job: "Builds the website", line: "Lewis builds the website." },
  { name: "Maud Carrow", job: "Bakes on Fridays", line: "Maud bakes on Fridays." },
  { name: "Jonah Weiss", job: "Head of the school", line: "Jonah is the head of the school." },
  { name: "Sofie Navarro", job: "Teaches jazz", line: "Sofie teaches jazz." },
  { name: "Eero Salo", job: "Lights the stage", line: "Eero lights the stage." },
  { name: "Astrid Lowe", job: "Writes the programmes", line: "Astrid writes the programmes." },
  { name: "Gustav Hale", job: "Founded us in 1981", line: "Gustav started all this in 1981." },
  { name: "Nadia Brook", job: "Plays the organ", line: "Nadia plays the organ." },
  { name: "Rafael Quiroz", job: "Conducts the big choir", line: "Rafael conducts the big choir." },
  { name: "Ida Bennett", job: "Looks after parents", line: "Ida looks after the parents." },
  { name: "Rhys Morgan", job: "Repairs music stands", line: "Rhys repairs the music stands." },
  { name: "Mika Arai", job: "Sings soprano, never late", line: "Mika has never been late." },
  { name: "Bram Okker", job: "Carries what is heavy", line: "Bram carries what is heavy." },
  { name: "Celeste Marin", job: "Sews the robes", line: "Celeste sews the robes." },
  { name: "Niko Petrov", job: "Lowest voice in the house", line: "Niko has the lowest voice." },
  { name: "Esra Demir", job: "Finds us halls to sing in", line: "Esra finds the halls." },
  { name: "Quentin Abel", job: "Cooks for eighty on tour", line: "Quentin cooks on tour." },
]

/** Names that are given away at the start, so it is clear how the wall works. */
export const met = ["Jonah Weiss", "Sofie Navarro", "Quentin Abel"]

export const questions = [
  { ask: "Who bakes on Fridays?", answer: "Maud Carrow", hint: "Green is her colour." },
  { ask: "Who has the lowest voice?", answer: "Niko Petrov", hint: "Look for the white brick wall." },
  { ask: "Who drives the bus?", answer: "Owen Pritt", hint: "The cap is always the wrong way round." },
  { ask: "Who dives without a tank?", answer: "Freya Holm", hint: "The sea is right behind her." },
  { ask: "Who started all this in 1981?", answer: "Gustav Hale", hint: "He has the longest beard and the longest stories." },
  { ask: "Who repairs the music stands?", answer: "Rhys Morgan", hint: "Round glasses." },
  { ask: "Who conducts the big choir?", answer: "Rafael Quiroz", hint: "White shirt, grey marble." },
  { ask: "Who writes the programmes?", answer: "Astrid Lowe", hint: "Red hair, blue lake." },
]
