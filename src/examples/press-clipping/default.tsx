import { PressClipping } from "@/components/ui/press-clipping";

// A made-up paper and a made-up article.
export default function PressClippingDemo() {
  return (
    <PressClipping
      className="max-w-sm"
      paper="The Holm Courier"
      date="Saturday, May 11, page 7"
      headline="The timetable that waits for the ferry"
      before="We missed the 9:40 on purpose, to see what would happen. The app noticed before we did."
      after="Not everything is there yet: the outer islands are missing, and the map drains an old phone."
      byline="Ilse Brandvold"
    >
      It is the first travel app that seems to have stood on a wet quay itself.
    </PressClipping>
  );
}
