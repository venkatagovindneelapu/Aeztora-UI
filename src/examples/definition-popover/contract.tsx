import { Definition, DefinitionProvider, type DefinitionEntry } from "@/components/ui/definition-popover";

const words: Record<string, DefinitionEntry> = {
  notice: { word: "Notice", meaning: "A letter or an email that says the rent ends. It counts from the day after it arrives." },
  deposit: {
    word: "Deposit",
    meaning: (
      <>
        Money we keep safe for you. You get it back within 14 days after you leave, minus <Definition term="damage">damage</Definition>.
      </>
    ),
    extra: <p className="border-t pt-2 text-foreground tabular-nums">€1,480.00, paid on 1 March</p>,
  },
  damage: { word: "Damage", meaning: "More than normal use. A worn floor is normal, a burn in it is not. Photos from the first day decide." },
};

export default function DefinitionPopoverContract() {
  return (
    <DefinitionProvider words={words}>
      <ol className="grid w-full max-w-sm gap-4 border-l pl-5 text-sm leading-relaxed" start={7}>
        <li className="text-pretty">
          <span className="font-medium">7. Leaving.</span> You can end the rent at any time with one month of <Definition term="notice">notice</Definition>.
        </li>
        <li className="text-pretty">
          <span className="font-medium">8. Money back.</span> The <Definition term="deposit">deposit</Definition> goes back to the account it came from, unless there is <Definition term="damage">damage</Definition>.
        </li>
      </ol>
    </DefinitionProvider>
  );
}
