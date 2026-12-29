import { AgendaList, type AgendaDay } from "@/components/ui/agenda-list";
import { Avatar, AvatarFallback, AvatarGroup, AvatarImage } from "@/components/ui/avatar";
import { facePhoto } from "@/lib/sample-photos";

const Faces = ({ names }: { names: string[] }) => (
  <AvatarGroup>
    {names.map((name) => (
      <Avatar key={name} size="xs">
        <AvatarImage src={facePhoto(name)} alt={name} />
        <AvatarFallback>{name[0]}</AvatarFallback>
      </Avatar>
    ))}
  </AvatarGroup>
);

const days: AgendaDay[] = [
  {
    id: "mon",
    weekday: "Mon",
    date: "17",
    events: [
      { id: "1", start: "09:00", end: "09:45", title: "Week ahead", detail: "Long table", aside: <Faces names={["Omar", "Selma"]} /> },
      { id: "2", start: "13:00", end: "15:00", title: "Paint samples", detail: "Shop floor" },
    ],
  },
  {
    id: "tue",
    weekday: "Tue",
    date: "18",
    events: [
      { id: "3", start: "08:30", end: "09:00", title: "Call the tile maker", detail: "Lisbon", tone: "quiet" },
      { id: "4", start: "10:30", end: "12:00", title: "Kitchen drawings", detail: "Studio 2", tone: "brand", aside: <Faces names={["Selma", "Finn", "Uma"]} /> },
      { id: "5", start: "14:00", end: "14:30", title: "Budget with Omar", detail: "By phone" },
      { id: "6", start: "16:00", end: "17:30", title: "Visit to Mill Lane", detail: "Bring the keys", tone: "warning", aside: <Faces names={["Finn"]} /> },
    ],
  },
  { id: "wed", weekday: "Wed", date: "19", events: [] },
  {
    id: "thu",
    weekday: "Thu",
    date: "20",
    events: [
      { id: "7", start: "09:30", end: "12:30", title: "Hang the shelves", detail: "Mill Lane", aside: <Faces names={["Omar", "Finn"]} /> },
      { id: "8", start: "15:00", end: "16:00", title: "Photos of the staircase", detail: "Old Town" },
    ],
  },
  { id: "fri", weekday: "Fri", date: "21", events: [{ id: "9", start: "11:00", end: "11:45", title: "Hand over the keys", detail: "Mill Lane", tone: "brand" }] },
];

export default function AgendaListDemo() {
  return <AgendaList label="Plan of the week" days={days} now={{ day: "tue", time: "11:10" }} className="max-w-md" />;
}
