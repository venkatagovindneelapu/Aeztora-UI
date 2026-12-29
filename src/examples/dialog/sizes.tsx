import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

const sizes = [
  { size: "default", label: "Default", text: "384 pixels wide. Right for a question or a short form." },
  { size: "lg", label: "Large", text: "512 pixels wide. Room for a list or two fields side by side." },
  { size: "xl", label: "Extra large", text: "672 pixels wide. For a preview, a table or a settings page." },
] as const;

export default function DialogSizes() {
  return (
    <div className="flex flex-wrap justify-center gap-2">
      {sizes.map(({ size, label, text }) => (
        <Dialog key={size}>
          <DialogTrigger render={<Button variant="outline" />}>{label}</DialogTrigger>
          <DialogContent size={size}>
            <DialogHeader>
              <DialogTitle>{label} dialog</DialogTitle>
              <DialogDescription>{text}</DialogDescription>
            </DialogHeader>
            <DialogFooter showCloseButton />
          </DialogContent>
        </Dialog>
      ))}
    </div>
  );
}
