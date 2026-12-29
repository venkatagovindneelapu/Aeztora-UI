import { FileTextIcon } from "lucide-react";
import { Attachment, AttachmentContent, AttachmentDescription, AttachmentMedia, AttachmentTitle, AttachmentTrigger } from "@/components/ui/attachment";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

const notes = ["Move the launch to 14 April.", "Priya checks the returns page before Friday.", "Ask the warehouse for a second pickup on Mondays."];

export default function AttachmentPreview() {
  return (
    <Dialog>
      <Attachment className="w-full max-w-xs">
        <AttachmentMedia>
          <FileTextIcon />
        </AttachmentMedia>
        <AttachmentContent>
          <AttachmentTitle>launch-meeting.md</AttachmentTitle>
          <AttachmentDescription>Notes · 3 decisions</AttachmentDescription>
        </AttachmentContent>
        <DialogTrigger render={<AttachmentTrigger aria-label="Open launch-meeting.md" />} />
      </Attachment>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>launch-meeting.md</DialogTitle>
          <DialogDescription>Three decisions from Tuesday.</DialogDescription>
        </DialogHeader>
        <ol className="list-decimal space-y-1.5 pl-5 marker:text-muted-foreground">
          {notes.map((note) => (
            <li key={note}>{note}</li>
          ))}
        </ol>
      </DialogContent>
    </Dialog>
  );
}
