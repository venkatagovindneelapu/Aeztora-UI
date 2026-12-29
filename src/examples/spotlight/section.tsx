import { Button } from "@/components/ui/button";
import { Spotlight } from "@/components/ui/spotlight";

export default function SpotlightSection() {
  return (
    <section className="@container relative flex w-full max-w-xl flex-col items-center overflow-hidden px-6 py-20 text-center">
      <Spotlight size={540} strength={0.26} edge={false} rest={{ x: 0.5, y: 0 }} />
      <h3 className="relative font-heading text-4xl font-semibold tracking-tight text-balance @md:text-5xl">Close the books by Friday</h3>
      <p className="relative mt-4 max-w-sm text-sm text-muted-foreground">Ledgerly matches 94 percent of your bank lines before you open it.</p>
      <Button size="lg" className="relative mt-7">Match last month</Button>
    </section>
  );
}
