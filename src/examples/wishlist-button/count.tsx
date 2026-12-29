import { WishlistButton } from "@/components/ui/wishlist-button";

const lists = [{ id: "all", name: "Saved", count: 2 }];

export default function WishlistButtonCount() {
  return (
    <div className="flex w-full max-w-sm items-center gap-4 border-y py-4">
      <div className="min-w-0 flex-1 text-sm">
        <p className="font-medium">Stoneware bowl, 22 cm</p>
        <p className="text-muted-foreground">Saved most in the shop this week</p>
      </div>
      <WishlistButton product="Stoneware bowl" lists={lists} count={1299} />
    </div>
  );
}
