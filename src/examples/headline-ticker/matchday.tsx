import { HeadlineTicker } from "@/components/ui/headline-ticker";

export default function HeadlineTickerMatchday() {
  return (
    <HeadlineTicker
      className="max-w-xl"
      label="Live"
      every={3500}
      items={[
        { id: "1", tag: "67'", text: "Norrby 2, Kestrel Bay 1. Header by Astrid Lunde" },
        { id: "2", tag: "61'", text: "Yellow card for Kestrel Bay, number 6" },
        { id: "3", tag: "58'", text: "Norrby 1, Kestrel Bay 1. Penalty" },
      ]}
    />
  );
}
