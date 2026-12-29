import { ArrowUpRightIcon } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Magnetic } from "@/components/ui/magnetic";
import { facePhoto } from "@/lib/sample-photos";

export default function MagneticDemo() {
  return (
    <div className="flex w-full max-w-lg flex-col items-center text-center">
      <h3 className="font-heading text-5xl font-semibold tracking-tight text-balance">Have a room in mind?</h3>
      <Magnetic reach={56} className="mt-9">
        <Button size="lg" className="h-14 px-7 text-base">Tell us about it<ArrowUpRightIcon /></Button>
      </Magnetic>
      <p className="mt-9 flex items-center gap-2.5 text-sm text-muted-foreground">
        <Avatar size="sm"><AvatarImage src={facePhoto("Ilse")} alt="" /><AvatarFallback>IV</AvatarFallback></Avatar>
        Ilse Verhoeven answers within a day
      </p>
    </div>
  );
}
