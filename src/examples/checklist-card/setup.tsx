"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import { ChecklistCard } from "@/components/ui/checklist-card";

export default function ChecklistCardSetup() {
  const [done, setDone] = React.useState(["account"]);
  const finish = (id: string) => setDone((now) => [...now, id]);

  return (
    <ChecklistCard
      title="Open your shop"
      doneText="Your shop is ready"
      sink={false}
      className="max-w-md"
      value={done}
      onValueChange={setDone}
      items={[
        { id: "account", label: "Create an account" },
        { id: "product", label: "Add a first product", help: "One photo, a name and a price are enough.", action: <Button size="sm" onClick={() => finish("product")}>Add</Button> },
        { id: "bank", label: "Connect a bank account", help: "Payouts arrive every Tuesday.", action: <Button size="sm" variant="outline" onClick={() => finish("bank")}>Connect</Button> },
        { id: "postage", label: "Set what postage costs", help: "You can offer it for free above an amount.", action: <Button size="sm" variant="outline" onClick={() => finish("postage")}>Set</Button> },
      ]}
    />
  );
}
