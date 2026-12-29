import Link from "next/link";
import { ArrowUpRightIcon } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";

export default function ButtonLink() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-2">
      <Link href="#pricing" className={buttonVariants()}>
        See pricing
      </Link>
      <Link href="#docs" className={buttonVariants({ variant: "outline" })}>
        Read the docs
        <ArrowUpRightIcon data-icon="inline-end" />
      </Link>
    </div>
  );
}
