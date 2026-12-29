import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";

export default function NativeSelectDemo() {
  return (
    <NativeSelect defaultValue="" aria-label="Country" className="w-52">
      <NativeSelectOption value="">Choose a country</NativeSelectOption>
      <NativeSelectOption value="dk">Denmark</NativeSelectOption>
      <NativeSelectOption value="ie">Ireland</NativeSelectOption>
      <NativeSelectOption value="jp">Japan</NativeSelectOption>
      <NativeSelectOption value="pt">Portugal</NativeSelectOption>
      <NativeSelectOption value="uy">Uruguay</NativeSelectOption>
    </NativeSelect>
  );
}
