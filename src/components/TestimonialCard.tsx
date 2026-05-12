import { Star } from "lucide-react";

type Props = {
  name: string;
  initials: string;
  rating: number;
  text: string;
  color: string;
};

export default function TestimonialCard({ name, initials, rating, text, color }: Props) {
  return (
    <article className="rounded-2xl bg-card/60 border border-border p-5">
      <div className="flex items-center gap-3">
        <div
          className="w-10 h-10 rounded-full flex items-center justify-center text-xs font-semibold text-foreground"
          style={{ backgroundColor: color }}
        >
          {initials}
        </div>
        <div>
          <p className="font-medium text-sm">{name}</p>
          <div className="flex gap-0.5 text-star mt-0.5">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                size={11}
                fill={i < rating ? "currentColor" : "none"}
                stroke="currentColor"
              />
            ))}
          </div>
        </div>
      </div>
      <p className="mt-4 text-xs text-muted-foreground leading-relaxed">{text}</p>
    </article>
  );
}
