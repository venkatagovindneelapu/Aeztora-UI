import { ScrollBelt } from "@/components/ui/scroll-belt";
import { samplePhoto } from "@/lib/sample-photos";

const word = "px-3 font-heading text-6xl font-semibold tracking-tighter whitespace-nowrap";
const photo = "mx-2 h-12 w-20 object-cover";

/** Sample photos. Put your own in their place. */
export default function ScrollBeltDemo() {
  return (
    <div className="w-full max-w-2xl divide-y border-y">
      <ScrollBelt lean={8} className="py-3">
        <span className={word}>Bread at seven</span>
        <img src={samplePhoto("bread")} alt="A cut loaf of sourdough" draggable={false} className={photo} />
        <span className={word}>Coffee until four</span>
        <img src={samplePhoto("pour")} alt="Coffee running into a cup" draggable={false} className={photo} />
      </ScrollBelt>
      <ScrollBelt reverse lean={8} className="py-3 text-muted-foreground">
        <span className={word}>Closed on Mondays</span>
        <img src={samplePhoto("street")} alt="A quiet street with green doors" draggable={false} className={photo} />
        <span className={word}>Kids eat free</span>
        <img src={samplePhoto("still-3")} alt="A bowl of lemons" draggable={false} className={photo} />
      </ScrollBelt>
      <p className="py-3 text-center text-sm text-muted-foreground">Scroll the page, or grab a row and throw it.</p>
    </div>
  );
}
