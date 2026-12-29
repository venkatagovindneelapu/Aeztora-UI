"use client";

import * as React from "react";
import { ErrorNotice } from "@/components/ui/error-notice";

export default function ErrorNoticeDemo() {
  const tries = React.useRef(0);

  return (
    <ErrorNotice
      defaultOpen
      title="The invoice was not sent"
      description="The mailbox of Reedmark Studio did not answer. Your invoice is saved as a draft."
      successText="Invoice 2041 is on its way"
      details={{
        Code: "MAIL-504",
        Invoice: "2041, 1,860.00 EUR",
        Time: "12 June, 16:08:31",
        Request: "req_7hQ2mVx0",
      }}
      onRetry={async () => {
        await new Promise((done) => setTimeout(done, 700));
        // The first try fails, the second one works.
        tries.current += 1;
        if (tries.current === 1) throw new Error("no answer");
      }}
    />
  );
}
