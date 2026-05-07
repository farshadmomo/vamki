import Header from "./components/Header";
import Hero from "./components/Hero";
import Categories from "./components/Categories";
import Products from "./components/Products";
import HeroBanner from "./components/HeroBanner";

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <Header />
      <HeroBanner />
      <Categories />
      <Products />
      <Hero />
    </div>
  );
}
