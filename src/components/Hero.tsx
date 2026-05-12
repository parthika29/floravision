import { Play, ChevronRight, Star } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpeg";
import plant from "@/assets/plant-aglaonema.png";
import Button from "./Button";

export default function Hero() {
  return (
    <section className="relative min-h-screen w-full overflow-hidden">

      <img
        src={heroBg}
        alt="background"
        width={1536}
        height={1024}
        className="absolute inset-0 w-full h-full object-contain"
      />
      <div className="absolute inset-0 bg-[#050805]/60"/>

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 pt-32 pb-20">
        <div className="grid lg:grid-cols-2 gap-10 items-start">
         
          <div className="max-w-xl">
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight">
              Earth's Exhale
            </h1>
            <p className="mt-5 text-sm text-muted-foreground leading-relaxed max-w-md">
              "Earth Exhale" symbolizes the purity and vitality of the Earth's natural
              environment and its essential role in sustaining life.
            </p>

            <div className="mt-8 flex items-center gap-5">
              <Button>Buy Now</Button>
              <button className="flex items-center gap-2 text-sm hover:text-accent">
                <span className="w-9 h-9 rounded-full border border-border flex items-center justify-center">
                  <Play size={14} fill="currentColor" />
                </span>
                <span className="italic">Live Demo...</span>
              </button>
            </div>

            
            <div className="mt-16 max-w-sm rounded-2xl bg-card/70 backdrop-blur border border-border p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center text-sm font-medium">
                  RH
                </div>
                <div>
                  <p className="text-sm font-medium">Ronnie Hamill</p>
                  <div className="flex gap-0.5 text-star">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={11} fill="currentColor" />
                    ))}
                  </div>
                </div>
              </div>
              <p className="mt-3 text-xs text-muted-foreground leading-relaxed">
                I can't express how thrilled I am with my new natural plants! They bring
                such a fresh and vibrant energy to my home.
              </p>
            </div>
          </div>

         
          <div className="lg:justify-self-end w-full max-w-md">
            <div className="rounded-2xl bg-card/70 backdrop-blur border border-border p-6 relative">
              <img
                src={plant}
                alt="Aglaonema plant"
                width={768}
                height={768}
                className="w-48 sm:w-56 mx-auto -mt-16"
              />
              <div className="mt-4">
                <p className="text-xs text-muted-foreground">Indoor Plant</p>
                <div className="flex items-center justify-between mt-1">
                  <h3 className="text-2xl font-medium">Aglaonema plant</h3>
                  <ChevronRight size={20} />
                </div>
                <Button className="mt-5">Buy Now</Button>
                <div className="flex justify-center gap-1 mt-5">
                  <span className="w-5 h-0.5 bg-foreground" />
                  <span className="w-1.5 h-1.5 rounded-full bg-muted-foreground" />
                  <span className="w-1.5 h-1.5 rounded-full bg-muted-foreground" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
