import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const parts = [
  {
    name: "Overview",
    text: "Riverside pump station is on schedule. The new valves arrive on Tuesday and the crew needs two days to fit them.",
  },
  {
    name: "Activity",
    text: "Leila Haddad moved the inspection to 14 March. Owen Pryce uploaded four photos of the inlet yesterday.",
  },
  {
    name: "Files",
    text: "Eleven files, 48 MB in all. The latest is the pressure report from Friday.",
  },
];

export default function TabsDemo() {
  return (
    <Tabs defaultValue="Overview" className="w-full max-w-md">
      <TabsList>
        {parts.map((part) => (
          <TabsTrigger key={part.name} value={part.name}>
            {part.name}
          </TabsTrigger>
        ))}
      </TabsList>
      {parts.map((part) => (
        <TabsContent key={part.name} value={part.name} className="min-h-24 rounded-xl border bg-card p-4 leading-relaxed text-muted-foreground shadow-raised">
          {part.text}
        </TabsContent>
      ))}
    </Tabs>
  );
}
