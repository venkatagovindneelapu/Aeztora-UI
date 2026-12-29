import { QuotedReply } from "@/components/ui/quoted-reply";

const messages = [
  { id: "quote-a", name: "Noemi", text: "Does anyone still have the measurements of the old shelf? The carpenter calls at noon." },
  { id: "quote-b", name: "Rafal", text: "I think Teun wrote them on the wall behind the door." },
  { id: "quote-c", name: "Noemi", text: "Of course he did." },
  { id: "quote-d", name: "Rafal", text: "The paint is still wet in the hall, so go around the back." },
];

export default function QuotedReplyDemo() {
  return (
    <div
      role="region"
      aria-label="Chat about the shelf"
      tabIndex={0}
      className="flex h-72 w-full max-w-sm flex-col gap-2 overflow-y-auto overscroll-contain rounded-xl border bg-card p-4 text-sm outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
    >
      <div className="w-[85%] shrink-0 self-end rounded-xl bg-primary p-1.5 text-primary-foreground">
        <QuotedReply author="Noemi" jumpTo="quote-a">
          Does anyone still have the measurements of the old shelf?
        </QuotedReply>
        <p className="px-1.5 pt-1.5 pb-0.5 leading-5.5">Found them: 182 by 94, and 31 deep. Press the quote to see the question.</p>
      </div>
      <p className="shrink-0 py-1 text-center text-xs text-muted-foreground">Earlier today</p>
      {messages.map((message) => (
        <div key={message.id} id={message.id} className="w-fit max-w-[85%] shrink-0">
          <p className="mb-1 text-xs text-muted-foreground">{message.name}</p>
          <p className="rounded-xl bg-secondary px-3 py-2 leading-5.5">{message.text}</p>
        </div>
      ))}
    </div>
  );
}
