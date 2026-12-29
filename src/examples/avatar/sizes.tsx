import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { facePhoto } from "@/lib/sample-photos";

const sizes = ["xs", "sm", "default", "lg", "xl"] as const;

export default function AvatarSizes() {
  return (
    <div className="flex items-end gap-5">
      {sizes.map((size) => (
        <div key={size} className="flex flex-col items-center gap-2.5">
          <Avatar size={size}>
            <AvatarImage src={facePhoto("Jonas Lind")} alt="" />
            <AvatarFallback>JL</AvatarFallback>
          </Avatar>
          <span className="text-xs text-muted-foreground">{size}</span>
        </div>
      ))}
    </div>
  );
}
