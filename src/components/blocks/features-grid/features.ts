import {
  BellOffIcon,
  CalendarSearchIcon,
  FootprintsIcon,
  GlobeIcon,
  HashIcon,
  LayoutTemplateIcon,
  LinkIcon,
  MessageSquareXIcon,
  PrinterIcon,
  ShieldIcon,
  Undo2Icon,
  WifiOffIcon,
  type LucideIcon,
} from "lucide-react"

export type Feature = {
  icon: LucideIcon
  title: string
  text: string
  /** A shortcut such as `mod+z`, shown as keys. */
  keys?: string
  /** A plain fact, shown when there is no shortcut. */
  fact?: string
}

export const features: Feature[] = [
  { icon: GlobeIcon, title: "Time zones in a row", text: "Nine in Lisbon and five in Osaka, read across one line.", fact: "418 zones" },
  { icon: ShieldIcon, title: "Focus blocks", text: "Hold two hours a day. Invitations bounce off them.", keys: "F" },
  { icon: LinkIcon, title: "Slots, not your week", text: "Send three times that suit you. They pick one.", fact: "No account needed" },
  { icon: FootprintsIcon, title: "Travel time", text: "The tram ride is added before and after.", fact: "From the last place" },
  { icon: CalendarSearchIcon, title: "Jump to a day", text: "Type a date and you are there.", keys: "G" },
  { icon: Undo2Icon, title: "Undo anything", text: "Moved the wrong meeting? Go ten steps back.", keys: "mod+Z" },
  { icon: HashIcon, title: "Week numbers", text: "For everyone who plans in week 37.", fact: "ISO 8601" },
  { icon: WifiOffIcon, title: "Works on the train", text: "Open and edit without signal. It syncs later.", fact: "30 days on the device" },
  { icon: MessageSquareXIcon, title: "Decline with a note", text: "A short reason goes with the no.", keys: "D" },
  { icon: LayoutTemplateIcon, title: "Templates", text: "A standing agenda for every one to one.", fact: "12 ready made" },
  { icon: BellOffIcon, title: "Quiet hours", text: "No pings after 18:30, or on a Sunday.", fact: "Per calendar" },
  { icon: PrinterIcon, title: "Print a week", text: "On paper, for the fridge door.", keys: "mod+P" },
]
