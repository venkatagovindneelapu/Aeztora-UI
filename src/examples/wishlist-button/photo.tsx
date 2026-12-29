import { WishlistButton } from "@/components/ui/wishlist-button";
import { samplePhoto } from "@/lib/sample-photos";

const lists = [
  { id: "kitchen", name: "Kitchen", count: 7, photo: samplePhoto("kitchen") },
  { id: "later", name: "Maybe later", count: 23, photo: samplePhoto("tins") },
];
const products = [
  { name: "Dotted pitcher", price: "$58", photo: "pitcher", alt: "A white pitcher with large blue dots", saved: ["kitchen"] },
  { name: "Tall blue vase", price: "$74", photo: "vase", alt: "A slim dark blue vase", saved: [] },
];

export default function WishlistButtonPhoto() {
  return (
    <div className="grid w-full max-w-md grid-cols-2 gap-3">
      {products.map((item) => (
        <figure key={item.name} className="relative">
          <img src={samplePhoto(item.photo)} alt={item.alt} className="aspect-square w-full object-cover ring-1 ring-foreground/10" />
          <WishlistButton variant="icon" product={item.name} lists={lists} defaultValue={item.saved} className="absolute top-2 right-2" />
          <figcaption className="flex justify-between pt-2 text-sm">
            <span className="font-medium">{item.name}</span>
            <span className="text-muted-foreground">{item.price}</span>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}
