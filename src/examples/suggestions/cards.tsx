import { BugIcon, FileSearchIcon, FlaskConicalIcon, GitPullRequestIcon } from "lucide-react";
import { Suggestion, Suggestions } from "@/components/ui/suggestions";

export default function SuggestionsCards() {
  return (
    <Suggestions variant="cards" className="max-w-xl" aria-label="Ways to start">
      <Suggestion icon={<FileSearchIcon />} description="Learn how the parts of this repo fit together.">
        Explain the codebase
      </Suggestion>
      <Suggestion icon={<BugIcon />} description="Paste an error and get to the cause.">
        Track down a bug
      </Suggestion>
      <Suggestion icon={<FlaskConicalIcon />} description="Cover the files that changed this week.">
        Write missing tests
      </Suggestion>
      <Suggestion icon={<GitPullRequestIcon />} description="Get a second look before you ask a teammate.">
        Review a pull request
      </Suggestion>
    </Suggestions>
  );
}
