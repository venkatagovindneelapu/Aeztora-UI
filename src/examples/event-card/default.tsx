import { EventCard } from "@/components/ui/event-card";
import { facePhoto, samplePhoto } from "@/lib/sample-photos";

const guests = ["Tomas", "Amara", "Finn", "Selma"].map((name) => ({ name, photo: facePhoto(name) }));

export default function EventCardDemo() {
  return (
    <EventCard
      title="Bread for beginners"
      date="2027-05-14T18:30"
      until="2027-05-14T21:00"
      place="Oven room, Tallow Yard 3"
      image={<img src={samplePhoto("bread-board")} alt="A round board with bread, herbs and a knife" />}
      guests={guests}
      going={11}
      capacity={16}
      me={{ name: "You", photo: facePhoto("Mira") }}
      defaultReply="going"
    />
  );
}
