import { ShoppingBag } from "lucide-react";
import Button from "./Button";
import SectionTitle from "./SectionTitle";
import desk1 from "@/assets/plant-desk1.png";
import desk2 from "@/assets/plant-desk2.png";

const items = [
  {
    title: "For Your Desks Decorations",
    desc: "I recently added a beautiful desk decoration plant to my workspace, and it has made such a positive difference!",
    price: "Rs. 599/-",
    img: desk1,
    reverse: false,
  },
  {
    title: "For Your Desks Decorations",
    desc: "The greenery adds a touch of nature and serenity to my desk, making it feel more inviting and calming",
    price: "Rs. 399/-",
    img: desk2,
    reverse: true,
  },
];

export default function TrendyPlants() {
  return (
    <section className="mx-auto max-w-7xl px-5 sm:px-8 pb-10">
      <SectionTitle>Our Trendy plants</SectionTitle>

      <div className="space-y-10">
        {items.map((it, i) => (
          <div
            key={i}
            className="rounded-3xl bg-card/60 backdrop-blur border border-border p-6 sm:p-10"
          >
            <div
              className={`grid md:grid-cols-2 gap-6 items-center ${
                it.reverse ? "md:[&>div:first-child]:order-2" : ""
              }`}
            >
              <div className="flex justify-center">
                <img
                  src={it.img}
                  alt={it.title}
                  width={768}
                  height={768}
                  loading="lazy"
                  className="w-56 sm:w-72"
                />
              </div>
              <div>
                <h3 className="text-2xl sm:text-3xl font-medium">{it.title}</h3>
                <p className="mt-3 text-sm text-muted-foreground max-w-md">{it.desc}</p>
                <p className="mt-4 text-xl">{it.price}</p>
                <div className="mt-5 flex items-center gap-3">
                  <Button>Explore</Button>
                  <button
                    aria-label="Add to cart"
                    className="w-9 h-9 rounded-md border border-border flex items-center justify-center hover:bg-muted"
                  >
                    <ShoppingBag size={15} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
