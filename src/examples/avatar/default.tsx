import { Avatar, AvatarBadge, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { facePhoto } from "@/lib/sample-photos";

export default function AvatarDemo() {
  return (
    <div className="flex items-center gap-3">
      <Avatar size="lg">
        <AvatarImage src={facePhoto("Mira Okafor")} alt="" />
        <AvatarFallback>MO</AvatarFallback>
        <AvatarBadge status="online" />
      </Avatar>
      <div className="text-sm">
        <p className="font-medium">Maya Okafor</p>
        <p className="text-muted-foreground">Product designer, Lagos</p>
      </div>
    </div>
  );
}
