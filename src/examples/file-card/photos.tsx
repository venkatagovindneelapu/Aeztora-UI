"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import { FileCard } from "@/components/ui/file-card";
import { samplePhoto } from "@/lib/sample-photos";

// Sample photos. Put your own in their place.
const shots = ["tide-boats", "marina", "buoy", "windsock"];

export default function FileCardPhotos() {
  const [progress, setProgress] = React.useState(64);

  React.useEffect(() => {
    if (progress === 64 || progress >= 100) return;
    const wait = setTimeout(() => setProgress((now) => Math.min(100, now + 9)), 180);
    return () => clearTimeout(wait);
  }, [progress]);

  return (
    <div className="grid w-full max-w-lg grid-cols-2 gap-5">
      <FileCard
        name="Harbour day.zip"
        detail="4 photos, 18 MB"
        aspect={1}
        downloadHref="#harbour-day"
        pages={shots.map((name) => <img key={name} src={samplePhoto(name)} alt="" />)}
      />
      <div>
        <FileCard
          name="Harbour film.mov"
          detail={progress < 100 ? "Uploading, 212 MB" : "212 MB, just now"}
          aspect={1}
          progress={progress}
          pages={[<img key="wave" src={samplePhoto("wave")} alt="" />]}
        />
        {progress === 64 ? <Button size="sm" variant="outline" className="mt-2" onClick={() => setProgress(66)}>Go on uploading</Button> : null}
      </div>
    </div>
  );
}
