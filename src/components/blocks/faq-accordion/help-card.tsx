import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { facePhoto } from "@/lib/sample-photos"
import { buttonVariants } from "@/components/ui/button"
import { Tray, TrayFooter, TraySheet } from "@/components/ui/tray"
import { cn } from "@/lib/utils"

/** The way out, for the question that isn't here. */
export function HelpCard({ className }: { className?: string }) {
  return (
    <div className={cn("max-w-sm", className)}>
      <Tray className="[--tray-inset:--spacing(4)]">
        <TraySheet>
          <div className="flex items-center gap-3">
            <Avatar size="lg">
              <AvatarImage src={facePhoto("Maren")} alt="" />
              <AvatarFallback>MK</AvatarFallback>
            </Avatar>
            <div>
              <p className="font-medium">Maren packs the boxes</p>
              <p className="text-muted-foreground">
                She also answers the phone
              </p>
            </div>
          </div>
          <div className="mt-4 grid grid-cols-2 gap-2">
            <a
              href="tel:+441632960142"
              className={buttonVariants({ variant: "outline" })}
            >
              01632 960142
            </a>
            <a
              href="mailto:maren@bramble.example"
              className={buttonVariants({ variant: "outline" })}
            >
              Write to her
            </a>
          </div>
        </TraySheet>
        <TrayFooter>Monday to Friday, 9 to 5. Usually muddy.</TrayFooter>
      </Tray>
    </div>
  )
}
