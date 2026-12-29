import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { TypingIndicator } from "@/components/ui/typing-indicator";
import { facePhoto } from "@/lib/sample-photos";

const chats = [
  { name: "Beatriz Alves", time: "Now", typing: "typing", last: "" },
  { name: "Owen Hart", time: "Now", typing: "recording", last: "" },
  { name: "Sanna Virtanen", time: "08:15", typing: "", last: "The parcel is at the front desk." },
];

export default function TypingIndicatorList() {
  return (
    <ul className="w-full max-w-xs divide-y overflow-hidden rounded-xl border bg-card text-sm">
      {chats.map((chat) => (
        <li key={chat.name} className="flex items-center gap-3 px-3 py-2.5">
          <Avatar size="lg">
            <AvatarImage src={facePhoto(chat.name)} alt="" />
            <AvatarFallback>{chat.name[0]}</AvatarFallback>
          </Avatar>
          <div className="min-w-0 flex-1">
            <p className="flex items-baseline justify-between gap-2">
              <span className="truncate font-medium">{chat.name}</span>
              <span className="text-xs text-muted-foreground tabular-nums">{chat.time}</span>
            </p>
            {chat.typing ? (
              <TypingIndicator variant="text" verb={chat.typing} people={[{ name: chat.name }]} />
            ) : (
              <p className="truncate text-muted-foreground">{chat.last}</p>
            )}
          </div>
        </li>
      ))}
    </ul>
  );
}
