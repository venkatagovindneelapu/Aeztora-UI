import { LinkIcon, SearchIcon } from "lucide-react";
import { InputGroup, InputGroupAddon, InputGroupInput, InputGroupText } from "@/components/ui/input-group";

export default function InputGroupDemo() {
  return (
    <div className="grid w-full max-w-sm gap-3">
      <InputGroup>
        <InputGroupInput aria-label="Search files" placeholder="Search files" />
        <InputGroupAddon>
          <SearchIcon />
        </InputGroupAddon>
        <InputGroupAddon align="inline-end">128 files</InputGroupAddon>
      </InputGroup>
      <InputGroup>
        <InputGroupInput aria-label="Website" placeholder="harbor.studio" className="pl-0.5!" />
        <InputGroupAddon>
          <LinkIcon />
          <InputGroupText>https://</InputGroupText>
        </InputGroupAddon>
      </InputGroup>
      <InputGroup>
        <InputGroupInput aria-label="Price" inputMode="decimal" placeholder="0.00" className="tabular-nums" />
        <InputGroupAddon>
          <InputGroupText>$</InputGroupText>
        </InputGroupAddon>
        <InputGroupAddon align="inline-end">
          <InputGroupText>USD</InputGroupText>
        </InputGroupAddon>
      </InputGroup>
    </div>
  );
}
