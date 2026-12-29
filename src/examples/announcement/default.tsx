import { Announcement, AnnouncementArrow, AnnouncementTag, AnnouncementText } from "@/components/ui/announcement";
import { Button } from "@/components/ui/button";

export default function AnnouncementDemo() {
  return (
    <div className="flex flex-col items-center text-center">
      <Announcement render={<a href="#release" />}>
        <AnnouncementTag>New</AnnouncementTag>
        <AnnouncementText>
          Stock counts sync in real time
          <AnnouncementArrow />
        </AnnouncementText>
      </Announcement>
      <h1 className="mt-5 max-w-lg text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
        Every shelf, counted before you ask
      </h1>
      <p className="mt-4 max-w-sm text-pretty text-muted-foreground">
        One list for the shop, the website and the van. It changes the moment something sells.
      </p>
      <div className="mt-6 flex gap-2">
        <Button size="lg">Count your first shelf</Button>
        <Button size="lg" variant="outline">See it work</Button>
      </div>
    </div>
  );
}
