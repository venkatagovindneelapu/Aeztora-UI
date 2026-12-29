"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import { PermissionPrimer, PermissionPrimerSample } from "@/components/ui/permission-primer";
import { samplePhoto } from "@/lib/sample-photos";

// Leave `request` out in your app, and the real browser is asked.
const pretend = () => new Promise<NotificationPermission>((done) => setTimeout(() => done("granted"), 1600));

// Sample photos. Put your own in their place.
export default function PermissionPrimerDemo() {
  const [round, setRound] = React.useState(0);
  const [open, setOpen] = React.useState(true);

  if (!open)
    return (
      <Button variant="outline" onClick={() => setOpen(true)}>
        Ask me again
      </Button>
    );

  return (
    <div className="flex w-full flex-col items-center gap-3">
      <PermissionPrimer
        key={round}
        title="Hear when your ferry changes?"
        description="Two or three notices on the day you travel, none on other days."
        request={pretend}
        onLater={() => setOpen(false)}
        samples={[
          <PermissionPrimerSample key="gate" media={<img src={samplePhoto("ferry")} alt="" />} title="Leaves from pier 4" time="07:10">
            Not pier 2. Boarding from 07:35
          </PermissionPrimerSample>,
          <PermissionPrimerSample key="wind" media={<img src={samplePhoto("windsock")} alt="" />} title="20 minutes late" time="06:48">
            Strong wind in the sound
          </PermissionPrimerSample>,
          <PermissionPrimerSample key="ticket" media={<img src={samplePhoto("harbour")} alt="" />} title="Your ticket is ready" time="Mon">
            Two adults, one bicycle
          </PermissionPrimerSample>,
        ]}
      />
      <Button variant="ghost" size="sm" className="text-muted-foreground" onClick={() => setRound(round + 1)}>
        Start over
      </Button>
    </div>
  );
}
