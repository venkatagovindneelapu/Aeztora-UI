import { AnswerBranches } from "@/components/ui/answer-branches";

function Pair({ question, answer }: { question: string; answer: string }) {
  return (
    <>
      <p className="font-medium">{question}</p>
      <p className="mt-2 text-muted-foreground">{answer}</p>
    </>
  );
}

export default function AnswerBranchesQuestion() {
  return (
    <div className="w-full max-w-lg px-5">
      <AnswerBranches
        branches={[
          { id: "a", label: "As first asked", content: <Pair question="Is the museum open?" answer="Which one do you mean? There are three in Whitby." /> },
          {
            id: "b",
            label: "Edited once",
            content: <Pair question="Is the whaling museum open on 26 December?" answer="No. It is closed from 24 December to 1 January and opens again on Friday 2 January at 10:00." />,
          },
        ]}
      />
    </div>
  );
}
