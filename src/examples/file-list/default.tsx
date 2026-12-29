import { FileList, type FileListItem } from "@/components/ui/file-list";
import { samplePhoto } from "@/lib/sample-photos";

// Sample photos. Put your own in their place.
const files: FileListItem[] = [
  { id: "1", name: "Lighthouse at dusk.tiff", size: 86_400_000, changed: "2027-05-12", preview: samplePhoto("lighthouse-night") },
  { id: "2", name: "Harbour, early.jpg", size: 9_200_000, changed: "2027-05-14", preview: samplePhoto("harbour") },
  { id: "3", name: "Crossing.mp4", size: 124_000_000, changed: "2027-05-09" },
  { id: "4", name: "Wind and halyards.wav", size: 41_300_000, changed: "2027-05-14" },
  { id: "5", name: "Captions.docx", size: 184_000, changed: "2027-05-16" },
  { id: "6", name: "Tide times May.csv", size: 12_600, changed: "2027-04-30" },
];

export default function FileListDemo() {
  return <FileList label="Photo story, the island" files={files} defaultValue={["2", "5"]} defaultSort="size" className="max-w-xl" />;
}
