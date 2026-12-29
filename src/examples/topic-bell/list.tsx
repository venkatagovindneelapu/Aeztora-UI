import { TopicBell, type BellLevel } from "@/components/ui/topic-bell";

const topics: { name: string; rate: string; level: BellLevel }[] = [
  { name: "Road works", rate: "3 a week", level: "all" },
  { name: "Council meetings", rate: "2 a month", level: "some" },
  { name: "Swimming pool hours", rate: "1 a month", level: "none" },
  { name: "Storm warnings", rate: "Only when needed", level: "all" },
];

export default function TopicBellList() {
  return (
    <ul className="w-full max-w-sm divide-y rounded-xl border bg-card text-sm shadow-raised">
      {topics.map((topic) => (
        <li key={topic.name} className="flex items-center gap-3 py-2.5 pr-2.5 pl-4">
          <span className="mr-auto min-w-0">
            <span className="block truncate font-medium">{topic.name}</span>
            <span className="block text-xs text-muted-foreground">{topic.rate}</span>
          </span>
          <TopicBell topic={topic.name} defaultValue={topic.level} variant="ghost" />
        </li>
      ))}
    </ul>
  );
}
