import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const days = [
  { day: "Day 1", title: "Arrive in Porto", text: "Check in from 15:00. Dinner is at 20:00, five minutes' walk from the hotel." },
  { day: "Day 2", title: "Train to Pinhão", text: "Leaves at 9:20 from São Bento. Sit on the right for the river." },
  { day: "Day 3", title: "Walk the terraces", text: "11 km with one steep hour. Bring two litres of water each." },
];

export default function AccordionTray() {
  return (
    <Accordion variant="tray" defaultValue={["Day 2"]} className="max-w-md">
      {days.map((item) => (
        <AccordionItem key={item.day} value={item.day}>
          <AccordionTrigger>
            <span className="w-10 shrink-0 font-normal text-muted-foreground tabular-nums">{item.day}</span>
            {item.title}
          </AccordionTrigger>
          <AccordionContent className="pl-13 text-muted-foreground">{item.text}</AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
