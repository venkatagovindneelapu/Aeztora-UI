import { KeyRoundIcon, MailIcon, SmartphoneIcon } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const methods = [
  { icon: KeyRoundIcon, title: "Password", text: "Last changed in March. Pick one you do not use anywhere else." },
  { icon: SmartphoneIcon, title: "Phone code", text: "We text a code to the number ending in 48 each time you sign in on a new device." },
  { icon: MailIcon, title: "Recovery email", text: "Used only when you cannot get in any other way." },
];

export default function AccordionOutline() {
  return (
    <Accordion variant="outline" defaultValue={["Phone code"]} className="max-w-md">
      {methods.map((method) => (
        <AccordionItem key={method.title} value={method.title}>
          <AccordionTrigger className="hover:no-underline">
            <method.icon className="text-muted-foreground" />
            {method.title}
          </AccordionTrigger>
          <AccordionContent className="pl-7 text-muted-foreground">{method.text}</AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
