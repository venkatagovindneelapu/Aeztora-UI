import { SearchInput } from "@/components/ui/search-input";

export default function SearchInputSizes() {
  return (
    <div className="grid w-full max-w-sm gap-3">
      <SearchInput size="sm" placeholder="Small" shortcut="s" />
      <SearchInput placeholder="Default" shortcut="mod+j" />
      <SearchInput size="lg" placeholder="Large" defaultValue="Harbor" />
      <SearchInput placeholder="Disabled" disabled />
    </div>
  );
}
