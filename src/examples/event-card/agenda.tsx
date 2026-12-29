import { EventCard } from "@/components/ui/event-card";

const dates = [
  { title: "Walk along the old quay", date: "2027-06-03T10:00", place: "Harbour clock", going: 18, capacity: 25 },
  { title: "Boat repair, open workshop", date: "2027-06-05T13:00", place: "Slipway 2", going: 8, capacity: 8 },
  { title: "Midsummer supper", date: "2027-06-24T19:30", place: "Long table, east pier", going: 61, capacity: 80 },
  { title: "Night swim", date: "2027-07-01T22:15", place: "Lido steps", going: 9, capacity: 30 },
];

export default function EventCardAgenda() {
  return (
    <div className="w-full max-w-md">
      <p className="pb-3 font-heading text-base font-semibold">This summer at the harbour</p>
      <ul className="divide-y border-y">
        {dates.map((item, i) => (
          <li key={item.title} className="py-3">
            <EventCard variant="row" defaultReply={i === 2 ? "going" : null} {...item} />
          </li>
        ))}
      </ul>
    </div>
  );
}
