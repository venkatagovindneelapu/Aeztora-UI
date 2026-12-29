export type Light = "off" | "on" | "blink"
export type LampId = "power" | "water" | "flame" | "link"

export const lamps: { id: LampId; name: string; lit: string; halo: string }[] = [
  { id: "power", name: "Power", lit: "bg-success", halo: "bg-success/20" },
  { id: "water", name: "Water", lit: "bg-brand", halo: "bg-brand/25" },
  { id: "flame", name: "Flame", lit: "bg-warning", halo: "bg-warning/20" },
  { id: "link", name: "Link", lit: "bg-foreground", halo: "bg-foreground/15" },
]

export const words: Record<Light, string> = { off: "Off", on: "On", blink: "Blinking" }
export const order: Light[] = ["off", "on", "blink"]

export type Code = {
  id: string
  /** Power, water, flame, link. */
  lights: [Light, Light, Light, Light]
  title: string
  means: string
  /** Can people leave it running? */
  safe: "fine" | "careful" | "stop"
  minutes: number
  need: string
  steps: string[]
  after: string
}

/** Sample article for a made-up boiler. Put the codes of your own device in their place. */
export const codes: Code[] = [
  {
    id: "low-water",
    lights: ["on", "blink", "off", "on"],
    title: "The boiler is short of water",
    means: "The pressure fell below 0.8 bar, so the flame stays out. This happens once or twice a year and is not a fault.",
    safe: "fine",
    minutes: 5,
    need: "The filling hose from the bag under the lid",
    steps: [
      "Turn the boiler off and wait until the gauge stops moving.",
      "Screw the hose to the blue tap and to the valve marked F.",
      "Open the tap slowly. Close it when the gauge stands at 1.5 bar.",
      "Take the hose off and turn the boiler on again.",
    ],
    after: "Does the pressure fall again within a week? Then water is getting out somewhere, and somebody should look.",
  },
  {
    id: "ready",
    lights: ["on", "on", "off", "on"],
    title: "All is well, it is waiting",
    means: "There is enough water and nobody asks for heat. The flame lamp comes on when a room gets cold or a tap runs.",
    safe: "fine",
    minutes: 1,
    need: "Nothing",
    steps: ["Turn a room up by two degrees.", "Listen for a click and wait for the flame lamp."],
    after: "No flame after two minutes? Check the clock on the room control. It may be on holiday.",
  },
  {
    id: "heating",
    lights: ["on", "on", "on", "on"],
    title: "It is heating",
    means: "Everything runs. If the rooms stay cold, the warm water does not reach them.",
    safe: "fine",
    minutes: 10,
    need: "The small square key for the radiators",
    steps: ["Feel each radiator. Cold at the top means air inside.", "Open its valve with the key until water comes.", "Look at the gauge afterwards. Fill up if it is below 1 bar."],
    after: "All of them lukewarm? Turn the water temperature up to 60 degrees.",
  },
  {
    id: "no-flame",
    lights: ["on", "on", "blink", "on"],
    title: "The flame did not catch",
    means: "It tried three times and then stopped, so that no gas collects.",
    safe: "careful",
    minutes: 4,
    need: "Nothing",
    steps: ["Check that the yellow gas tap stands in line with the pipe.", "See if the cooker has gas. If not, call your gas company.", "Hold the reset button for five seconds, once."],
    after: "Blinks again after one reset? Leave it off and call us. Do not keep trying.",
  },
  {
    id: "frozen",
    lights: ["on", "blink", "blink", "on"],
    title: "The drain pipe is frozen",
    means: "Water cannot leave the boiler. It happens when the pipe runs outside and it is colder than about minus four.",
    safe: "careful",
    minutes: 20,
    need: "A bottle of warm water, not boiling",
    steps: ["Find the white plastic pipe on the outside wall.", "Lay the warm bottle against it, starting at the open end.", "When it drips, hold the reset button for five seconds."],
    after: "Ask for a foam sleeve at the next service. It costs little and ends this for good.",
  },
  {
    id: "too-hot",
    lights: ["blink", "on", "blink", "on"],
    title: "It got too hot and switched off",
    means: "The water did not move, so the boiler stopped itself. Usually all radiators are shut or the pump is stuck.",
    safe: "stop",
    minutes: 30,
    need: "Nothing",
    steps: ["Turn the boiler off at the wall.", "Open two radiators all the way.", "Wait half an hour, then turn it on again."],
    after: "The second time on one day is a job for a fitter. Leave it off until then.",
  },
  {
    id: "gas",
    lights: ["blink", "blink", "blink", "blink"],
    title: "Leave the house, then call",
    means: "The sensor smells gas or smoke. It may be wrong, but do not wait to find out.",
    safe: "stop",
    minutes: 1,
    need: "Your phone, used outside",
    steps: ["Do not touch any switch, also not a light.", "Close the yellow gas tap if you pass it.", "Go outside with everybody and call the emergency number of your gas company."],
    after: "Go back in only when they say so.",
  },
  {
    id: "offline",
    lights: ["on", "on", "off", "blink"],
    title: "It lost your wifi",
    means: "Heating works as before. Only the app cannot reach it.",
    safe: "fine",
    minutes: 3,
    need: "Your wifi password",
    steps: ["Turn your router off and on, and wait two minutes.", "Still blinking? Hold the link button until it blinks fast.", "Open the app and choose Add a boiler."],
    after: "A new router with a new name needs the last two steps once.",
  },
  {
    id: "dark",
    lights: ["off", "off", "off", "off"],
    title: "It has no power",
    means: "Nothing reaches the boiler. Most of the time it is a fuse, or the switch beside it.",
    safe: "fine",
    minutes: 3,
    need: "A torch, if the fuse box is in the dark",
    steps: ["Look for a switch on the wall within an arm's length and turn it on.", "Check the fuse with the word Boiler or Heating.", "Push the plug in, if there is one."],
    after: "Does the fuse fall out again? Leave it out and call an electrician.",
  },
]

export const difference = (a: Light[], b: Light[]) => a.filter((light, index) => light !== b[index]).length
