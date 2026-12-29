import { Frame, FrameLabel } from "@/components/ui/frame";
import { Pattern } from "@/components/ui/pattern";

export default function FrameLabels() {
  return (
    <div className="flex flex-wrap justify-center gap-10 p-2">
      <Frame className="h-36 w-64">
        <FrameLabel>Fig. 2</FrameLabel>
        <Pattern variant="diagonal" />
        <FrameLabel side="bottom" align="end">
          16:9
        </FrameLabel>
      </Frame>
      <Frame variant="handles" className="flex h-36 w-64 flex-col justify-center px-6">
        <p className="text-lg font-semibold tracking-tight">Weekly summary</p>
        <p className="text-sm text-muted-foreground">Sent every Monday at 8:00</p>
        <FrameLabel side="bottom" align="center">
          256 × 144
        </FrameLabel>
      </Frame>
    </div>
  );
}
