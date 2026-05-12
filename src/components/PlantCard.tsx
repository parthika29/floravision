import { ShoppingBag } from "lucide-react";

type Props = {
  name: string;
  desc: string;
  price: string;
  image: string;
};

export default function PlantCard({ name, desc, price, image }: Props) {
  return (
    <article className="rounded-2xl bg-card/60 border border-border p-5 pt-12 transition-transform hover:-translate-y-1 hover:border-accent">
      <div className="flex justify-center -mt-20 mb-3">
        <img
          src={image}
          alt={name}
          width={768}
          height={768}
          loading="lazy"
          className="w-36 h-36 object-contain"
        />
      </div>
      <h3 className="text-lg font-medium">{name}</h3>
      <p className="mt-2 text-xs text-muted-foreground leading-relaxed h-12">{desc}</p>
      <div className="mt-4 flex items-center justify-between">
        <span className="text-base">{price}</span>
        <button
          aria-label={`Add ${name} to cart`}
          className="w-8 h-8 rounded-md border border-border flex items-center justify-center hover:bg-muted"
        >
          <ShoppingBag size={14} />
        </button>
      </div>
    </article>
  );
}
