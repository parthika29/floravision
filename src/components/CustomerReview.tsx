import SectionTitle from "./SectionTitle";
import TestimonialCard from "./TestimonialCard";

const reviews = [
  {
    name: "Shelly Russel",
    initials: "SR",
    rating: 4,
    text: "Just got my hands on some absolutely awesome plants, and I couldn't be happier!",
    color: "#7a4a2f",
  },
  {
    name: "Lula Rolfson",
    initials: "LR",
    rating: 4,
    text: "Each one has its own unique charm and personality, and they've already started brightening up my space. The vibrant colors and fresh greenery make such a huge difference in my home.",
    color: "#a8956b",
  },
  {
    name: "Carol Huels",
    initials: "CH",
    rating: 4,
    text: "It's like bringing a little piece of nature indoors. Definitely worth the investment — my plant collection has never looked better!",
    color: "#b03a2e",
  },
];

export default function CustomerReview() {
  return (
    <section className="mx-auto max-w-7xl px-5 sm:px-8 pb-16">
      <SectionTitle>Customer Review</SectionTitle>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
        {reviews.map((r) => (
          <TestimonialCard key={r.name} {...r} />
        ))}
      </div>
    </section>
  );
}
