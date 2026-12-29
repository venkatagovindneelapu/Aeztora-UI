import { ConversationList, ConversationRow } from "@/components/ui/conversation-row";
import { facePhoto } from "@/lib/sample-photos";

export default function ConversationRowStates() {
  return (
    <ConversationList aria-label="Chats in every state" className="w-full max-w-sm">
      <ConversationRow value="mention" name="Kasper and 4 others" icon="K4" time="Now" unread={2} mention>
        @Rosa can you bring the projector?
      </ConversationRow>
      <ConversationRow value="draft" name="Hiro Tanabe" src={facePhoto("Hiro")} presence="busy" time="09:31" draft="I looked at the numbers again and" />
      <ConversationRow value="pinned" name="Marguerite Roux" src={facePhoto("Marguerite")} time="Sun" from="You" pinned>
        See you at the ferry.
      </ConversationRow>
      <ConversationRow value="muted" name="Street 14 neighbours" icon="14" time="Sat" unread={128} muted from="Gustav">
        The bins are out again
      </ConversationRow>
      <ConversationRow value="typing" name="Celeste Moreau" src={facePhoto("Celeste")} presence="online" time="Now">
        <span className="text-brand">Celeste is typing</span>
      </ConversationRow>
    </ConversationList>
  );
}
