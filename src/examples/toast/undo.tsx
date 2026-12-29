"use client";

import * as React from "react";
import { ArchiveIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/toast";

export default function ToastUndo() {
  const [archived, setArchived] = React.useState(false);

  function archive() {
    setArchived(true);
    const id = toast.add({
      title: "Conversation archived",
      actionProps: {
        children: "Undo",
        onClick: () => {
          setArchived(false);
          toast.close(id);
        },
      },
    });
  }

  return (
    <Button variant="outline" disabled={archived} onClick={archive}>
      <ArchiveIcon data-icon="inline-start" />
      {archived ? "Archived" : "Archive"}
    </Button>
  );
}
