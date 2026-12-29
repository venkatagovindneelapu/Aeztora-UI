import { CameraIcon, CodeXmlIcon, MessageCircleIcon, MicIcon, PlayIcon } from "lucide-react";
import { SocialRow } from "@/components/ui/social-row";

export default function SocialRowDemo() {
  return (
    <SocialRow
      links={[
        { name: "Photos", handle: "@fernhollow", href: "#photos", icon: <CameraIcon />, followers: 48210 },
        { name: "Video", handle: "Fernhollow Garden", href: "#video", icon: <PlayIcon />, followers: 126400 },
        { name: "Posts", handle: "@fern.hollow", href: "#posts", icon: <MessageCircleIcon />, followers: 9384 },
        { name: "Podcast", handle: "Soil and Shade", href: "#podcast", icon: <MicIcon />, followers: 17652 },
        { name: "Code", handle: "fernhollow", href: "#code", icon: <CodeXmlIcon />, followers: 731 },
      ]}
    />
  );
}
