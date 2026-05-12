import SectionTitle from "./SectionTitle";
import PlantCard from "./PlantCard";
import aglaonema from "@/assets/plant-aglaonema.png";
import plantain from "@/assets/plant-plantain.png";
import cactus from "@/assets/plant-cactus.png";
import swiss from "@/assets/plant-swiss.png";
import sansevieria from "@/assets/plant-sansevieria.png";
import agave from "@/assets/plant-agave.png";

const plants = [
  {
    name: "Aglaonema plant",
    desc: "The Aglaonema plant, commonly known as Chinese Evergreen known for its attractive foliage and ease of care",
    price: "Rs. 300/-",
    image: aglaonema,
  },
  {
    name: "Plantain Lilies",
    desc: "Hostas are primarily grown for their lush, decorative leaves, which come in a wide variety of shapes, sizes,",
    price: "Rs. 380/-",
    image: plantain,
  },
  {
    name: "Cactus",
    desc: "It is known for their ability to thrive in arid environments",
    price: "Rs. 259/-",
    image: cactus,
  },
  {
    name: "Swiss cheese Plant",
    desc: "It is a popular tropical houseplant known for its distinctive, perforated leaves",
    price: "Rs. 400/-",
    image: swiss,
  },
  {
    name: "Sansevieria plant",
    desc: "It is a popular indoor plant admired for its striking appearance and low-maintenance nature.",
    price: "Rs. 450/-",
    image: sansevieria,
  },
  {
    name: "Agave plant",
    desc: "The Agave plant is a genus of succulent plants known for their striking rosette of thick, fleshy leaves and architectural forms.",
    price: "Rs. 359/-",
    image: agave,
  },
];

export default function TopSellingPlants() {
  return (
    <section className="mx-auto max-w-7xl px-5 sm:px-8 pb-16">
      <SectionTitle>Our Top Selling Plants</SectionTitle>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mt-16">
        {plants.map((p) => (
          <PlantCard key={p.name} {...p} />
        ))}
      </div>
    </section>
  );
}
