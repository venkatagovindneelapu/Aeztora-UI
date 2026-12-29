/*
 * Sample statement for a made-up ferry company. Test your own site with people who use it this way,
 * write down what they found, and check what the law of your country asks a statement to say.
 */
export type State = "works" | "partly" | "no"
export type WayId = "listen" | "keys" | "large" | "voice" | "silent" | "tired"

export const ways: { id: WayId; name: string }[] = [
  { id: "listen", name: "I listen to it" },
  { id: "keys", name: "I use only the keyboard" },
  { id: "large", name: "I make it large" },
  { id: "voice", name: "I talk to it" },
  { id: "silent", name: "I do not hear it" },
  { id: "tired", name: "I need more time" },
]

export type TaskId = "find" | "cabin" | "pay" | "ticket" | "news"
export const tasks: { id: TaskId; name: string }[] = [
  { id: "find", name: "Find a crossing" },
  { id: "cabin", name: "Choose a cabin on the deck plan" },
  { id: "pay", name: "Pay" },
  { id: "ticket", name: "Show the ticket on board" },
  { id: "news", name: "Hear about delays" },
]

type Finding = { state: State; text: string; until?: string; fixed?: string }
const fine = (text: string): Finding => ({ state: "works", text })

export const findings: Record<WayId, Record<TaskId, Finding>> = {
  listen: {
    find: fine("The results are a list. Each one begins with the time."),
    cabin: { state: "no", text: "The deck plan is a drawing, and a screen reader says only \"image\".", until: "Choose \"cabins as a list\" above the plan. It has the same cabins and prices.", fixed: "March 2027" },
    pay: fine("Every field says its name and what went wrong."),
    ticket: fine("The ticket reads out the ship, the time and your cabin."),
    news: fine("A delay is announced once and does not interrupt you."),
  },
  keys: {
    find: fine("You can type the date. You never have to open the calendar."),
    cabin: { state: "partly", text: "The arrows move from cabin to cabin, but the way out of the plan is hard to find.", until: "Press Escape to leave it.", fixed: "February 2027" },
    pay: fine("The order of the fields follows the page."),
    ticket: fine("It opens with Enter and closes with Escape."),
    news: fine("A link at the very top jumps to it."),
  },
  large: {
    find: fine("At 400 percent everything stands in one column."),
    cabin: { state: "partly", text: "At more than 200 percent the plan has to be moved sideways.", until: "The list of cabins has no such limit.", fixed: "March 2027" },
    pay: fine("Nothing is cut off, also with your own font."),
    ticket: fine("The code grows with the page and still scans."),
    news: fine("The bar with news grows downwards and hides nothing."),
  },
  voice: {
    find: fine("Say the words you see on a button and it is pressed."),
    cabin: { state: "partly", text: "The cabins are called by number. The number is small on the plan.", until: "Say \"show numbers\", or open the list.", fixed: "March 2027" },
    pay: { state: "partly", text: "The card field of our bank does not take a spoken number.", until: "Choose to pay by invoice. It costs the same.", fixed: "We are waiting for the bank" },
    ticket: fine("Say \"show ticket\"."),
    news: fine("It needs nothing from you."),
  },
  silent: {
    find: fine("There is no sound on this page."),
    cabin: fine("The film about the cabins has captions, written by a person."),
    pay: fine("You never have to call us."),
    ticket: fine("The scanner shows a green light and does not only beep."),
    news: { state: "partly", text: "On two older ships a delay is still only spoken.", until: "Turn on messages in the app, or ask at the desk for a card.", fixed: "May 2027" },
  },
  tired: {
    find: fine("The search stays filled in for a day."),
    cabin: fine("Your cabin is held for an hour, and you can ask for another one."),
    pay: fine("There is no clock. Nothing is lost if you stop halfway."),
    ticket: fine("It works without internet."),
    news: fine("Messages stay until you close them."),
  },
}

export const words: Record<State, string> = { works: "Works", partly: "Partly", no: "Does not work yet" }
export const sizes = [
  { value: 1, name: "Normal" },
  { value: 1.3, name: "Large" },
  { value: 1.6, name: "Very large" },
]
