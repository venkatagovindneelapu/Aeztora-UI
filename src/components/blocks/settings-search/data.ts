export type Setting = {
  id: string
  name: string
  section: string
  /** Other words people type for the same thing. */
  also: string
  note: string
  /** A switch has no choices. */
  choices?: string[]
  /** The value now: true or false for a switch, or one of the choices. */
  value: boolean | string
}

const add = (name: string, section: string, value: boolean | string, note: string, also = "", choices?: string[]): Setting => ({
  id: name.toLowerCase().replace(/[^a-z]+/g, "-"),
  name,
  section,
  also,
  note,
  value,
  choices,
})

export const firstSettings: Setting[] = [
  add("Alarm before a class", "Reminders", "15 minutes", "A sound on your phone before you have to leave.", "bell warning notification", ["Off", "15 minutes", "1 hour"]),
  add("Autoplay", "Listening", true, "The next lesson starts by itself.", "next continue"),
  add("Birthday", "You", false, "Friends see when it is your birthday.", "age date"),
  add("Captions", "Listening", true, "Words under every video.", "subtitles text deaf"),
  add("Cellular data", "Phone", false, "Load videos without wifi.", "mobile network roaming 5g"),
  add("Colour of the page", "Look", "Dark", "Easier on the eyes at night.", "theme dark light mode night", ["Light", "Dark", "By the clock"]),
  add("Download quality", "Phone", "Small", "Small files, or a sharp picture.", "video size storage hd", ["Small", "Sharp"]),
  add("Email once a week", "Reminders", true, "What you did, and what is next.", "newsletter summary mail"),
  add("Follow requests", "People", true, "You say yes before someone follows you.", "private account friends"),
  add("Goal for the day", "Learning", "20 minutes", "When the ring is full.", "target streak time", ["10 minutes", "20 minutes", "40 minutes"]),
  add("Hints", "Learning", true, "A small push when you are stuck.", "help tips"),
  add("Keyboard sounds", "Listening", false, "A click for every key.", "noise typing"),
  add("Language of the app", "Look", "English", "The lessons keep their own language.", "translate words", ["English", "Deutsch", "Español"]),
  add("Leaderboard", "People", false, "Compare your week with others.", "ranking score league"),
  add("Microphone", "Phone", true, "For lessons where you speak.", "voice record privacy"),
  add("Name on certificates", "You", "Full name", "What is printed when you finish.", "diploma print", ["First name", "Full name"]),
  add("Offline lessons", "Phone", true, "Keep the next three on this phone.", "download save plane"),
  add("Practice at weekends", "Reminders", false, "Saturday and Sunday count too.", "streak days free"),
  add("Profile", "You", "Friends", "Who can open your page.", "public private visible", ["Nobody", "Friends", "Everyone"]),
  add("Quiet at night", "Reminders", true, "Nothing between ten and seven.", "do not disturb sleep"),
  add("Reading speed", "Listening", "Normal", "How fast the teacher talks.", "slow fast playback", ["Slow", "Normal", "Fast"]),
  add("Read receipts", "People", true, "Others see that you read their message.", "seen message blue"),
  add("Reduce movement", "Look", false, "Pages change without sliding.", "motion animation dizzy"),
  add("Right-handed", "Look", true, "Buttons sit at the right thumb.", "left hand reach"),
  add("Speaking exercises", "Learning", true, "Leave them out when you can't talk.", "voice loud train"),
  add("Text size", "Look", "Normal", "Of everything you read.", "font letters big zoom", ["Small", "Normal", "Large"]),
  add("Time zone", "You", "Follows you", "When your day ends.", "clock travel", ["Follows you", "Stays at home"]),
  add("Vibration", "Phone", true, "A short buzz when you are right.", "haptic shake"),
  add("Week starts on", "Look", "Monday", "In your calendar and your goals.", "calendar sunday", ["Monday", "Sunday"]),
  add("Word of the day", "Reminders", true, "One new word at eight.", "daily message"),
]

export const firstOf = (setting: Setting) => setting.name[0]

export const inWords = (setting: Setting) => (typeof setting.value === "string" ? setting.value : setting.value ? "On" : "Off")

/** Names that start with the letters first, then other places in the name, then the other words. */
export function find(settings: Setting[], query: string) {
  const text = query.trim().toLowerCase()
  const rank = (setting: Setting) => {
    const name = setting.name.toLowerCase()
    if (name.startsWith(text)) return 0
    if (name.includes(` ${text}`)) return 1
    if (name.includes(text)) return 2
    if (setting.section.toLowerCase().startsWith(text)) return 3
    if (setting.also.split(" ").some((word) => word.startsWith(text))) return 4
    return 9
  }
  return settings
    .map((setting) => ({ setting, rank: rank(setting) }))
    .filter((item) => item.rank < 9)
    .sort((a, b) => a.rank - b.rank)
    .map((item) => item.setting)
}
