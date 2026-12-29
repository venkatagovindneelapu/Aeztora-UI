import {
  NativeSelect,
  NativeSelectOptGroup,
  NativeSelectOption,
} from "@/components/ui/native-select";

export default function NativeSelectGroups() {
  return (
    <NativeSelect defaultValue="lisbon" aria-label="Time zone" className="w-60">
      <NativeSelectOptGroup label="Europe">
        <NativeSelectOption value="lisbon">Lisbon (UTC+0)</NativeSelectOption>
        <NativeSelectOption value="berlin">Berlin (UTC+1)</NativeSelectOption>
        <NativeSelectOption value="athens">Athens (UTC+2)</NativeSelectOption>
      </NativeSelectOptGroup>
      <NativeSelectOptGroup label="Americas">
        <NativeSelectOption value="new-york">New York (UTC-5)</NativeSelectOption>
        <NativeSelectOption value="denver">Denver (UTC-7)</NativeSelectOption>
      </NativeSelectOptGroup>
    </NativeSelect>
  );
}
