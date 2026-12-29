import { ReadBy } from "@/components/ui/read-receipt";
import { facePhoto } from "@/lib/sample-photos";

// Sample photos. Put your own in their place.
const team = [
  { name: "Clara Weiss", time: "16:02" },
  { name: "Tunde Bakare", time: "16:04" },
  { name: "Yuki Mori", time: "16:11" },
  { name: "Emeka Obi", time: "16:30" },
  { name: "Saoirse Byrne", time: "17:15" },
  { name: "Henrik Dahl" },
  { name: "Leila Haddad" },
].map((person) => ({ ...person, src: facePhoto(person.name) }));

export default function ReadReceiptGroup() {
  return (
    <div className="flex w-full max-w-sm flex-col items-end gap-1 text-sm">
      <p className="rounded-xl bg-primary px-3.5 py-2.5 leading-6 text-pretty text-primary-foreground">
        Doors open at seven tomorrow, not eight. Bring your own mug, the dishwasher is still broken.
      </p>
      <ReadBy readers={team} />
    </div>
  );
}
