import { FileTextIcon } from "lucide-react";
import { QuotedReply } from "@/components/ui/quoted-reply";
import { samplePhoto } from "@/lib/sample-photos";

export default function QuotedReplyPhoto() {
  return (
    <div className="flex w-full max-w-xs flex-col gap-3 text-sm">
      <div className="w-full self-start rounded-xl bg-secondary p-1.5">
        {/* Sample photo. Put your own in its place. */}
        <QuotedReply author="Silas" media={<img src={samplePhoto("tiles")} alt="" />}>
          Photo
        </QuotedReply>
        <p className="px-1.5 pt-1.5 pb-0.5 leading-5.5">That is the pattern I want for the hall. Same green too.</p>
      </div>
      <div className="w-full self-end rounded-xl bg-primary p-1.5 text-primary-foreground">
        <QuotedReply author="Odile" media={<FileTextIcon />}>
          quote-tiler-revised.pdf, 2 pages
        </QuotedReply>
        <p className="px-1.5 pt-1.5 pb-0.5 leading-5.5">Page two is missing the skirting. Can you ask him?</p>
      </div>
    </div>
  );
}
