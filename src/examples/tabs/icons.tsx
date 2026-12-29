import { CodeIcon, EyeIcon, LayoutGridIcon, ListIcon, SquareKanbanIcon } from "lucide-react";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function TabsIcons() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-4">
      <Tabs defaultValue="preview">
        <TabsList aria-label="What to show">
          <TabsTrigger value="preview">
            <EyeIcon data-icon="inline-start" />
            Preview
          </TabsTrigger>
          <TabsTrigger value="code">
            <CodeIcon data-icon="inline-start" />
            Code
          </TabsTrigger>
        </TabsList>
      </Tabs>
      <Tabs defaultValue="board">
        <TabsList aria-label="Layout">
          <TabsTrigger value="board" aria-label="Board">
            <SquareKanbanIcon />
          </TabsTrigger>
          <TabsTrigger value="list" aria-label="List">
            <ListIcon />
          </TabsTrigger>
          <TabsTrigger value="gallery" aria-label="Gallery" disabled>
            <LayoutGridIcon />
          </TabsTrigger>
        </TabsList>
      </Tabs>
    </div>
  );
}
