"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/toast";

const total = 12;

export default function ToastProgress() {
  const [busy, setBusy] = React.useState(false);

  function upload() {
    setBusy(true);
    let done = 0;
    const id = toast.add({ type: "loading", title: "Uploading photos", description: `0 of ${total}`, timeout: 0 });

    // Stands in for your upload. One toast, updated as it goes.
    const timer = setInterval(() => {
      done += 1;
      if (done < total) return toast.update(id, { description: `${done} of ${total}` });
      clearInterval(timer);
      setBusy(false);
      toast.update(id, { type: "success", title: "Photos uploaded", description: `${total} files, 48 MB`, timeout: 4000 });
    }, 250);
  }

  return (
    <Button variant="outline" disabled={busy} onClick={upload}>
      Upload {total} photos
    </Button>
  );
}
