import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import TrendyPlants from "./components/TrendyPlants";
import TopSellingPlants from "./components/TopSellingPlants";
import CustomerReview from "./components/CustomerReview";
import BestO2 from "./components/BestO2";
import Footer from "./components/Footer";

export default function App() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <Navbar />
      <Hero />
      <TrendyPlants />
      <TopSellingPlants />
      <CustomerReview />
      <BestO2 />
      <Footer />
    </main>
  );
}
