import { ChecklistCard } from "@/components/ui/checklist-card";

export default function ChecklistCardDemo() {
  return (
    <ChecklistCard
      title="Before you lock the cabin"
      doneText="Safe trip home"
      defaultValue={["water", "ash"]}
      items={[
        { id: "water", label: "Drain the water pump" },
        { id: "ash", label: "Empty the ash into the metal bucket" },
        { id: "fridge", label: "Leave the fridge door open" },
        { id: "gas", label: "Close the gas bottle" },
        { id: "book", label: "Write a line in the guest book" },
        { id: "key", label: "Key back in the box, code 4417" },
      ]}
    />
  );
}
