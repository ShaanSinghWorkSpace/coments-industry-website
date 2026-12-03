
import Hero from "../components/home/Hero";
import BrandIntroduction from "../components/home/BrandIntroduction";
import ProductCategories from "../components/home/ProductCategories";
import ManufacturingSection from "../components/home/ManufacturingSection";
import ExperienceSection from "../components/home/ExperienceSection";
import InstallationsSection from "../components/home/InstallationsSection";
import FinalCTA from "../components/home/FinalCTA";

import "../styles/home.css";

function Home() {
  return (
    <>
      <Hero />
      <BrandIntroduction />
      <ProductCategories />
      <ManufacturingSection />
      <ExperienceSection />
      <InstallationsSection />
      <FinalCTA />
    </>
  );
}

export default Home;
