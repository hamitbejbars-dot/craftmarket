import Header from "@/components/Header";
import Hero from "@/components/Hero";
import CategoryTiles from "@/components/CategoryTiles";
import Marketplace from "@/components/Marketplace";
import MakerProfile from "@/components/MakerProfile";
import Benefits from "@/components/Benefits";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <CategoryTiles />
        <Marketplace />
        <MakerProfile />
        <Benefits />
      </main>
      <Footer />
    </>
  );
}
