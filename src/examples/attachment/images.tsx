import { XIcon } from "lucide-react";
import {
  Attachment,
  AttachmentAction,
  AttachmentActions,
  AttachmentContent,
  AttachmentDescription,
  AttachmentGroup,
  AttachmentMedia,
  AttachmentTitle,
} from "@/components/ui/attachment";
import { samplePhoto } from "@/lib/sample-photos";

const images = [
  { name: "kitchen.jpg", size: "1.2 MB", file: "kitchen" },
  { name: "front.jpg", size: "840 KB", file: "facade" },
  { name: "garden.jpg", size: "2.4 MB", file: "garden-after" },
  { name: "living-room.jpg", size: "2.1 MB", file: "living-room" },
];

export default function AttachmentImages() {
  return (
    <AttachmentGroup className="max-w-md px-1">
      {images.map((image) => (
        <Attachment key={image.name} orientation="vertical">
          <AttachmentMedia variant="image">
            <img src={samplePhoto(image.file)} alt="" />
          </AttachmentMedia>
          <AttachmentContent>
            <AttachmentTitle>{image.name}</AttachmentTitle>
            <AttachmentDescription>{image.size}</AttachmentDescription>
          </AttachmentContent>
          <AttachmentActions>
            <AttachmentAction aria-label={`Remove ${image.name}`}>
              <XIcon />
            </AttachmentAction>
          </AttachmentActions>
        </Attachment>
      ))}
    </AttachmentGroup>
  );
}
