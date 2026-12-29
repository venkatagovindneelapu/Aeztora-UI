import { StretchTabs, StretchTabsList, StretchTabsPanel, StretchTabsTab } from "@/components/ui/stretch-tabs";

const answers = [
  { id: "send", name: "Shipping", title: "Two days, with a time slot", text: "Orders before 15:00 leave the same day. You get a two-hour slot by text on the morning itself." },
  { id: "back", name: "Returns", title: "Sixty days to change your mind", text: "Print nothing. Show the code at any parcel shop and the money is back within three days." },
  { id: "fix", name: "Repairs", title: "Seven years of spare parts", text: "Hinges, handles and shades are free. Send a photo of what broke and we post the part." },
];

export default function StretchTabsVertical() {
  return (
    <StretchTabs orientation="vertical" defaultValue="back" className="w-full max-w-md gap-6">
      <StretchTabsList aria-label="Help" className="w-32 shrink-0">
        {answers.map((answer) => (
          <StretchTabsTab key={answer.id} value={answer.id}>
            {answer.name}
          </StretchTabsTab>
        ))}
      </StretchTabsList>
      <div className="min-h-36 min-w-0 flex-1 overflow-hidden">
        {answers.map((answer) => (
          <StretchTabsPanel key={answer.id} value={answer.id}>
            <h3 className="font-heading text-xl font-semibold tracking-tight text-balance">{answer.title}</h3>
            <p className="mt-2 leading-relaxed text-muted-foreground">{answer.text}</p>
          </StretchTabsPanel>
        ))}
      </div>
    </StretchTabs>
  );
}
