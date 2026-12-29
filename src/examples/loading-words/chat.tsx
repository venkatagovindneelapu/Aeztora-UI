import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { LoadingWords } from "@/components/ui/loading-words"
import { facePhoto } from "@/lib/sample-photos"

export default function LoadingWordsChat() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-4 text-sm">
      <p className="ml-auto max-w-[80%] rounded-lg bg-muted px-3 py-2">Can I move the boiler check to Thursday?</p>
      <div className="flex items-center gap-3">
        <Avatar>
          <AvatarImage src={facePhoto("Ravi")} alt="" />
          <AvatarFallback>R</AvatarFallback>
        </Avatar>
        <div className="min-w-0 flex-1">
          <p className="font-medium">Ravi, service desk</p>
          <LoadingWords
            mark={false}
            shuffle={false}
            interval={2800}
            className="text-muted-foreground"
            words={["Reading your question", "Opening the calendar", "Checking who is free on Thursday", "Writing back"]}
            last="This takes a little longer than normal"
          />
        </div>
      </div>
    </div>
  )
}
