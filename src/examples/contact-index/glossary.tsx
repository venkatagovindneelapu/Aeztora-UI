"use client";

import { ContactIndex } from "@/components/ui/contact-index";

const words = [
  ["Abeam", "At a right angle to the boat."], ["Aft", "Toward the back."], ["Bearing", "The direction to a mark, in degrees."], ["Bilge", "The lowest part inside the hull."],
  ["Cleat", "A fitting to tie a rope to."], ["Draught", "How deep the boat sits in the water."], ["Ebb", "The tide going out."], ["Fathom", "A depth of 1.83 metres."],
  ["Halyard", "The rope that pulls a sail up."], ["Keel", "The spine under the boat."], ["Lee", "The side away from the wind."], ["Neap", "A tide with little rise and fall."],
  ["Reef", "To make a sail smaller."], ["Slack", "The still water between two tides."], ["Tack", "To turn the bow through the wind."], ["Windward", "The side the wind comes from."],
].map(([word, meaning]) => ({ id: word, word, meaning }));

export default function ContactIndexGlossary() {
  return (
    <ContactIndex
      label="Words at sea"
      items={words}
      getName={(entry) => entry.word}
      viewClassName="h-72"
      className="max-w-md"
      renderItem={(entry) => (
        <>
          <p className="font-medium">{entry.word}</p>
          <p className="text-muted-foreground">{entry.meaning}</p>
        </>
      )}
    />
  );
}
