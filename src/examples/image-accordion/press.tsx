"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import { ImageAccordion, ImageAccordionItem } from "@/components/ui/image-accordion";
import { samplePhoto } from "@/lib/sample-photos";

const rooms = [
  { id: "living", title: "Living room", photo: "living-room", alt: "A bright room with a white sofa and black windows", text: "Lime plaster, oak floor, new windows. Finished in eleven weeks." },
  { id: "kitchen", title: "Kitchen", photo: "kitchen", alt: "A kitchen with dark lower cabinets", text: "Painted ash fronts and a stone top. The window was moved by a metre." },
  { id: "sitting", title: "Sitting room", photo: "sitting-room", alt: "A sitting room with round mirrors on the wall", text: "One wall came down, two mirrors went up. Lit from three sides." },
];

export default function ImageAccordionPress() {
  const [room, setRoom] = React.useState("kitchen");
  const at = rooms.findIndex((item) => item.id === room);

  return (
    <div className="w-full max-w-3xl space-y-3">
      <ImageAccordion trigger="press" strip={72} value={room} onValueChange={setRoom}>
        {rooms.map((item) => (
          <ImageAccordionItem key={item.id} value={item.id} title={item.title} image={<img src={samplePhoto(item.photo)} alt={item.alt} />}>
            <p className="mt-1 text-pretty text-muted-foreground">{item.text}</p>
          </ImageAccordionItem>
        ))}
      </ImageAccordion>
      <div className="flex items-center justify-between text-sm">
        <span className="text-muted-foreground tabular-nums">Room {at + 1} of {rooms.length}</span>
        <Button variant="outline" size="sm" onClick={() => setRoom(rooms[(at + 1) % rooms.length].id)}>Next room</Button>
      </div>
    </div>
  );
}
