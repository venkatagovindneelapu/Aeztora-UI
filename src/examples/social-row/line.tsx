import { CameraIcon, MessageCircleIcon, PlayIcon } from "lucide-react";
import { SocialRow } from "@/components/ui/social-row";

export default function SocialRowLine() {
  return (
    <div className="flex w-full max-w-3xl flex-wrap items-center justify-between gap-4 border-t pt-4">
      <p className="font-heading font-semibold tracking-tight">Marrow Street Bakery</p>
      <SocialRow
        layout="inline"
        defaultValue={1}
        links={[
          { name: "Photos", handle: "@marrowstreet", href: "#photos", icon: <CameraIcon />, followers: 22750 },
          { name: "Video", handle: "@marrow.bakes", href: "#video", icon: <PlayIcon />, followers: 61308 },
          { name: "Posts", handle: "@marrowstreet", href: "#posts", icon: <MessageCircleIcon />, followers: 4119 },
        ]}
      />
    </div>
  );
}
