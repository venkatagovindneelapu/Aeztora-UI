import { ArrowRightIcon } from "lucide-react";
import { ImageAccordion, ImageAccordionItem } from "@/components/ui/image-accordion";
import { samplePhoto } from "@/lib/sample-photos";

// Sample photos. Put your own in their place.
const walks = [
  { id: "forest", title: "Mirror lake", photo: "forest", alt: "Tall pines around a still green lake", text: "9 km, mostly flat", time: "2 h 40" },
  { id: "coast", title: "Cape path", photo: "coast", alt: "A long coastline seen from above", text: "14 km, steep start", time: "4 h 30" },
  { id: "dunes", title: "Red dunes", photo: "dunes", alt: "Wind lines on a dune of red sand", text: "6 km, start before nine", time: "2 h 15" },
  { id: "ridge", title: "Sunrise ridge", photo: "ridge", alt: "The sun coming up behind a mountain ridge", text: "11 km, bring a headlamp", time: "5 h 10" },
  { id: "tent", title: "High camp", photo: "tent", alt: "A green tent below granite towers", text: "18 km over two days", time: "8 h 45" },
];

export default function ImageAccordionDemo() {
  return (
    <ImageAccordion defaultValue="coast" className="max-w-4xl">
      {walks.map((walk) => (
        <ImageAccordionItem key={walk.id} value={walk.id} title={walk.title} image={<img src={samplePhoto(walk.photo)} alt={walk.alt} />}>
          <div className="mt-1 flex items-center justify-between gap-6 text-muted-foreground">
            <span>{walk.text}</span>
            <span className="tabular-nums">{walk.time}</span>
            <a href={`#${walk.id}`} className="inline-flex items-center gap-1 font-medium text-foreground underline-offset-4 hover:underline">
              Route <ArrowRightIcon className="size-4" />
            </a>
          </div>
        </ImageAccordionItem>
      ))}
    </ImageAccordion>
  );
}
