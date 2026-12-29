import { CalendarIcon, ImageIcon, LanguagesIcon, ListIcon, PenLineIcon } from "lucide-react";
import { Suggestion, Suggestions } from "@/components/ui/suggestions";

export default function SuggestionsScroll() {
  return (
    <div className="w-full max-w-md">
      <Suggestions scroll aria-label="Quick actions">
        <Suggestion icon={<ListIcon />}>Summarise</Suggestion>
        <Suggestion icon={<PenLineIcon />}>Rewrite shorter</Suggestion>
        <Suggestion icon={<LanguagesIcon />}>Translate</Suggestion>
        <Suggestion icon={<CalendarIcon />}>Find dates</Suggestion>
        <Suggestion icon={<ImageIcon />}>Describe the photos</Suggestion>
      </Suggestions>
    </div>
  );
}
