import { BellIcon, KeyRoundIcon, UserIcon } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const sections = [
  { name: "Profile", icon: UserIcon, text: "Your name, photo and time zone. Teammates see these next to your comments." },
  { name: "Password", icon: KeyRoundIcon, text: "Last changed in October. Use at least twelve characters and one that isn't a letter." },
  { name: "Alerts", icon: BellIcon, text: "One email each morning, plus a message on your phone when someone mentions you." },
];

export default function TabsVertical() {
  return (
    <Tabs defaultValue="Profile" orientation="vertical" className="w-full max-w-md gap-4 sm:gap-6">
      <TabsList variant="line" className="w-28 shrink-0 border-r sm:w-36">
        {sections.map((section) => (
          <TabsTrigger key={section.name} value={section.name} className="h-8 flex-none">
            <section.icon />
            {section.name}
          </TabsTrigger>
        ))}
      </TabsList>
      {sections.map((section) => (
        <TabsContent key={section.name} value={section.name} className="space-y-1.5 py-1.5">
          <h3 className="font-medium">{section.name}</h3>
          <p className="leading-relaxed text-muted-foreground">{section.text}</p>
        </TabsContent>
      ))}
    </Tabs>
  );
}
