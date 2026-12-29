import { Announcement, AnnouncementTag, AnnouncementText } from "@/components/ui/announcement";
import { StatusDot } from "@/components/ui/status";

export default function AnnouncementStatus() {
  return (
    <div className="flex flex-col items-center gap-4">
      <Announcement variant="tray">
        <AnnouncementTag>
          <StatusDot variant="success" pulse className="size-1.5" />
          Live
        </AnnouncementTag>
        <AnnouncementText>
          <span className="font-medium tabular-nums">1,284</span> orders packed today
        </AnnouncementText>
      </Announcement>
      <Announcement>
        <AnnouncementText>
          <StatusDot variant="brand" className="size-1.5" />
          Two places left for the June class
        </AnnouncementText>
      </Announcement>
    </div>
  );
}
