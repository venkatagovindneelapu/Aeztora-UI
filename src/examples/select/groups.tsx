import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const sans = [
  { value: "inter", label: "Inter" },
  { value: "geist", label: "Geist" },
  { value: "public-sans", label: "Public Sans" },
];
const serif = [
  { value: "source-serif", label: "Source Serif" },
  { value: "literata", label: "Literata" },
];

export default function SelectGroups() {
  return (
    <Select items={[...sans, ...serif]} defaultValue="geist">
      <SelectTrigger className="w-52" aria-label="Font">
        <SelectValue />
      </SelectTrigger>
      <SelectContent alignItemWithTrigger={false}>
        <SelectGroup>
          <SelectLabel>Sans serif</SelectLabel>
          {sans.map((font) => (
            <SelectItem key={font.value} value={font.value}>
              {font.label}
            </SelectItem>
          ))}
        </SelectGroup>
        <SelectSeparator />
        <SelectGroup>
          <SelectLabel>Serif</SelectLabel>
          {serif.map((font) => (
            <SelectItem key={font.value} value={font.value}>
              {font.label}
            </SelectItem>
          ))}
          <SelectItem value="custom" disabled>
            Custom font
          </SelectItem>
        </SelectGroup>
      </SelectContent>
    </Select>
  );
}
