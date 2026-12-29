import { ConversationList, ConversationRow } from "@/components/ui/conversation-row";
import { facePhoto } from "@/lib/sample-photos";

const people = [
  { id: "bram", name: "Bram de Wit", presence: "online" as const },
  { id: "zofia", name: "Zofia Nowak", presence: "online" as const, unread: 4 },
  { id: "idris", name: "Idris Cole", presence: "away" as const },
  { id: "tilda", name: "Tilda Berg", presence: "offline" as const, muted: true, unread: 1 },
  { id: "felix", name: "Felix Baumann", presence: "busy" as const, mention: true, unread: 1 },
];

export default function ConversationRowCompact() {
  return (
    <div className="w-56 border bg-sidebar p-2 text-sidebar-foreground">
      <p className="px-2 pb-1.5 text-xs text-muted-foreground">Direct messages</p>
      <ConversationList size="compact" defaultValue="bram" aria-label="Direct messages">
        {people.map(({ id, ...person }) => (
          <ConversationRow key={id} value={id} src={facePhoto(person.name)} {...person} />
        ))}
      </ConversationList>
    </div>
  );
}
