import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const regions = [
  { value: "fra", label: "Frankfurt" },
  { value: "dub", label: "Dublin" },
  { value: "iad", label: "Washington, D.C." },
  { value: "sfo", label: "San Francisco" },
  { value: "sin", label: "Singapore" },
  { value: "syd", label: "Sydney" },
];

export default function SelectDemo() {
  return (
    <Select items={regions}>
      <SelectTrigger className="w-52" aria-label="Region">
        <SelectValue placeholder="Choose a region" />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          {regions.map((region) => (
            <SelectItem key={region.value} value={region.value}>
              {region.label}
            </SelectItem>
          ))}
        </SelectGroup>
      </SelectContent>
    </Select>
  );
}
