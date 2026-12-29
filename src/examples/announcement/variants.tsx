import { PackageIcon } from "lucide-react";
import { Announcement, AnnouncementArrow, AnnouncementTag, AnnouncementText } from "@/components/ui/announcement";

export default function AnnouncementVariants() {
  return (
    <div className="flex flex-col items-center gap-4">
      <Announcement render={<a href="#labels" />}>
        <AnnouncementTag>v4.2</AnnouncementTag>
        <AnnouncementText>
          Labels print from the phone
          <AnnouncementArrow />
        </AnnouncementText>
      </Announcement>
      <Announcement variant="tray" render={<a href="#returns" />}>
        <AnnouncementTag>
          <PackageIcon aria-hidden />
          Returns
        </AnnouncementTag>
        <AnnouncementText>
          Buyers can start their own
          <AnnouncementArrow />
        </AnnouncementText>
      </Announcement>
      <Announcement variant="ink" render={<a href="#talk" />}>
        <AnnouncementTag>14 May</AnnouncementTag>
        <AnnouncementText>
          Watch the spring release live
          <AnnouncementArrow />
        </AnnouncementText>
      </Announcement>
    </div>
  );
}
