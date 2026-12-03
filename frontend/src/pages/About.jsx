
import AboutHero from "../components/about/AboutHero";
import CompanyIntroduction from "../components/about/CompanyIntroduction";
import CompanyHistory from "../components/about/CompanyHistory";
import LeadershipSection from "../components/about/LeadershipSection";
import ManufacturingCapabilities from "../components/about/ManufacturingCapabilities";
import QualitySection from "../components/about/QualitySection";
import ExperienceSection from "../components/about/ExperienceSection";
import WhyChooseUs from "../components/about/WhyChooseUs";

import "../styles/about.css";

function About() {
  return (
    <>
      <AboutHero />
      <CompanyIntroduction />
      <CompanyHistory />
      <LeadershipSection />
      <ManufacturingCapabilities />
      <QualitySection />
      <ExperienceSection />
      <WhyChooseUs />
    </>
  );
}

export default About;
