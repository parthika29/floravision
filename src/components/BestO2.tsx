import { ChevronLeft, ChevronRight } from "lucide-react";
import SectionTitle from "./SectionTitle";
import Button from "./Button";
import plant from "@/assets/plant-desk1.png";

export default function BestO2() {
  return (
    <section className="mx-auto max-w-7xl px-5 sm:px-8 pb-16">
      <SectionTitle>Our Best o2</SectionTitle>

      <div className="rounded-3xl bg-card/60 border border-border p-6 sm:p-10">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div className="flex justify-center">
            <img
              src={plant}
              alt="O2 plant"
              width={768}
              height={768}
              loading="lazy"
              className="w-64 sm:w-80"
            />
          </div>
          <div>
            <h3 className="text-2xl sm:text-3xl font-medium leading-snug">
              We Have Small And Best O2 Plants Collection's
            </h3>
            <p className="mt-4 text-sm text-muted-foreground">
              Oxygen-producing plants, often referred to as "O2 plants," are those that
              release oxygen into the atmosphere through the process of photosynthesis.
            </p>
            <p className="mt-3 text-sm text-muted-foreground">
              Many plants can help filter out pollutants and toxins from the air, such as
              formaldehyde, benzene, and trichloroethylene. This makes the air cleaner
              and healthier to breathe.
            </p>

            <div className="mt-6 flex items-center justify-between">
              <Button>Explore</Button>
              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                <button aria-label="Previous" className="hover:text-foreground">
                  <ChevronLeft size={16} />
                </button>
                <span>01/04</span>
                <button aria-label="Next" className="hover:text-foreground">
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="flex justify-center gap-1 mt-6">
        <span className="w-5 h-0.5 bg-foreground" />
        <span className="w-1.5 h-1.5 rounded-full bg-muted-foreground" />
        <span className="w-1.5 h-1.5 rounded-full bg-muted-foreground" />
      </div>
    </section>
  );
}
