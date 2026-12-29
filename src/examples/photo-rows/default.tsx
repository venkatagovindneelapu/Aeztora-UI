import { PhotoRows, PhotoRowsItem } from "@/components/ui/photo-rows";
import { samplePhoto } from "@/lib/sample-photos";

// Sample photos. Put your own in their place.
const days = [
  {
    name: "Over the pass",
    date: "Friday 12 September",
    photos: [
      { name: "fjord", alt: "A fjord between green mountains", ratio: 1.8, caption: "Lookout two", time: "09:14" },
      { name: "pack", alt: "A green backpack by a river", ratio: 0.75, caption: "Everything we own", time: "11:02" },
      { name: "tent", alt: "A tent on granite", ratio: 1.33, caption: "Camp at 1,640 m", time: "19:40" },
      { name: "stove", alt: "A camping stove at sunset", ratio: 1.1, caption: "Lentils again", time: "20:05" },
    ],
  },
  {
    name: "Down to the water",
    date: "Saturday 13 September",
    photos: [
      { name: "lake", alt: "A mountain lake with still water", ratio: 1.33, caption: "Not a ripple", time: "06:48" },
      { name: "beach-path", alt: "A path through dune grass", ratio: 1.6, caption: "Shoes off here", time: "13:20" },
      { name: "tide-boats", alt: "Fishing boats in a small harbour", ratio: 1.33, caption: "Fish for once", time: "17:55" },
      { name: "ferry", alt: "A white ferry with red trim", ratio: 1.1, caption: "The boat home", time: "18:30" },
    ],
  },
];

export default function PhotoRowsDemo() {
  return (
    <div className="flex w-full max-w-2xl flex-col gap-6">
      {days.map((day) => (
        <section key={day.name} className="flex flex-col gap-2">
          <div className="flex items-baseline justify-between gap-3">
            <h3 className="font-heading text-sm font-semibold">{day.name}</h3>
            <p className="text-xs text-muted-foreground">{day.date}</p>
          </div>
          <PhotoRows height={104}>
            {day.photos.map((photo) => (
              <PhotoRowsItem key={photo.name} src={samplePhoto(photo.name)} alt={photo.alt} ratio={photo.ratio} caption={photo.caption} detail={photo.time} />
            ))}
          </PhotoRows>
        </section>
      ))}
    </div>
  );
}
