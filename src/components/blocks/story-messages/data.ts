export type Message = { day: number; date: string; from: "them" | "us"; who: string; text: string; bad?: boolean }

/** Sample story. `day` counts from the first message. */
export const messages: Message[] = [
  { day: 0, date: "9 January", from: "them", who: "Esra", text: "Hello. We are a clinic with 14 rooms and nobody can find any of them. Can you help?" },
  { day: 1, date: "10 January", from: "us", who: "Joris", text: "Yes. May I come and get lost on Thursday?" },
  { day: 4, date: "13 January", from: "us", who: "Joris", text: "I was sent to the X-ray three times. I have a plan. It has colours in it." },
  { day: 22, date: "31 January", from: "them", who: "Esra", text: "The board says no to colours. They want numbers. I am sorry, I tried.", bad: true },
  { day: 23, date: "1 February", from: "us", who: "Joris", text: "Fine. We test both. 20 patients, a stopwatch, one morning." },
  { day: 31, date: "9 February", from: "us", who: "Joris", text: "Numbers: 4 minutes 10. Colours: 1 minute 5. Two people with numbers left the building." },
  { day: 32, date: "10 February", from: "them", who: "Esra", text: "The board says yes to colours." },
  { day: 67, date: "17 March", from: "us", who: "Joris", text: "The blue paint came out green. All of it. We paint again and we pay for it.", bad: true },
  { day: 74, date: "24 March", from: "them", who: "Esra", text: "It is blue. A boy of five just took his grandmother to room 11." },
  { day: 81, date: "31 March", from: "them", who: "Esra", text: "Late for their appointment last week: 3. In January it was 61." },
]
export const DAYS = messages[messages.length - 1].day
