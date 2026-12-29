import { facePhoto, samplePhoto } from "@/lib/sample-photos"

/** One plan. From this many people on, everyone pays the lower price. */
export const PRICE = { each: 9, eachLarge: 7, largeFrom: 21 }
/** Months you pay for when you pay a year ahead. */
export const YEAR_MONTHS = 10

// Sample photos. Put your own in their place.
export const writer = { name: "Esther Vale", role: "Started Tallow in 2019", photo: facePhoto("Esther") }
export const stampPhoto = samplePhoto("lighthouse")

/** The signature, one stroke after the other, on a 220 x 70 sheet. */
export const signature = [
  "M34 14C20 12 10 22 14 31C17 37 28 35 30 33C18 34 8 42 12 52C16 61 34 58 44 46",
  "M44 46C50 38 56 36 52 42C48 49 46 54 54 53C60 52 63 44 66 36C70 26 72 18 70 17C67 17 62 40 64 50C66 56 72 50 76 44",
  "M58 29C66 28 74 27 82 26",
  "M76 44C80 32 88 14 85 13C81 13 75 42 77 53C82 40 88 37 89 43C89 49 88 53 94 52C100 50 98 46 104 43C110 41 108 48 101 49C102 55 112 53 118 45C121 41 123 40 122 44C121 50 122 53 130 49",
  "M136 17C140 15 144 24 147 53C153 38 160 24 170 14",
  "M178 39C171 35 162 43 164 50C166 56 175 50 179 40C177 49 178 54 183 52C191 47 198 27 197 18C196 10 188 26 188 44C188 54 193 54 198 49C203 45 210 42 207 38C203 35 198 43 200 49C202 55 211 52 217 45",
]
