import { ArrowRightIcon, BookOpenIcon, LifeBuoyIcon } from "lucide-react";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const links = [
  { icon: BookOpenIcon, title: "Read the guide", text: "Set up your shop in about 20 minutes." },
  { icon: LifeBuoyIcon, title: "Ask for help", text: "Answers on weekdays, usually within 2 hours." },
];

export default function CardLinks() {
  return (
    <div className="grid w-full max-w-xl gap-4 sm:grid-cols-2">
      {links.map((link) => (
        <Card key={link.title} render={<a href="#" />} className="gap-3">
          <link.icon className="mx-(--card-spacing) size-4 text-muted-foreground" />
          <CardHeader>
            <CardTitle className="flex items-center gap-1.5 text-sm">
              {link.title}
              <ArrowRightIcon className="size-3.5 text-muted-foreground transition-transform group-hover/card:translate-x-0.5 motion-reduce:transition-none" />
            </CardTitle>
            <CardDescription>{link.text}</CardDescription>
          </CardHeader>
        </Card>
      ))}
    </div>
  );
}
