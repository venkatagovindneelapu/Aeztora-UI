import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const questions = [
  {
    title: "When does my order leave the workshop?",
    text: "Orders placed before 14:00 leave the same day. We send a tracking link when the courier picks it up.",
  },
  {
    title: "Can I change the size after ordering?",
    text: "Yes, until it ships. Open the order in your account and choose another size.",
  },
  {
    title: "What if it does not fit?",
    text: "Send it back within 30 days. The label is in the box and returns are free.",
  },
];

export default function AccordionDemo() {
  return (
    <Accordion defaultValue={[questions[0].title]} className="max-w-md">
      {questions.map((question) => (
        <AccordionItem key={question.title} value={question.title}>
          <AccordionTrigger>{question.title}</AccordionTrigger>
          <AccordionContent className="text-muted-foreground">{question.text}</AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
