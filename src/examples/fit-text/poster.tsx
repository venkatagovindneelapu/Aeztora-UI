import { FitText } from "@/components/ui/fit-text"

export default function FitTextPoster() {
  return (
    <div className="w-full max-w-72 bg-brand p-4 text-brand-foreground">
      <h3 className="flex flex-col gap-2">
        <FitText className="h-7">NIGHT MARKET</FitText>
        <FitText className="h-36">EAT</FitText>
        <FitText className="h-12">STANDING</FitText>
        <FitText className="h-20">UP</FitText>
      </h3>
      <p className="mt-4 flex justify-between text-sm font-medium">
        <span>Friday 9 October</span>
        <span>18:00 to 01:00</span>
      </p>
    </div>
  )
}
