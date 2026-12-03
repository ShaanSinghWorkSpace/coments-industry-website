
import { Link } from "react-router-dom";
import { FiArrowUpRight } from "react-icons/fi";
import { aboutImages } from "../../data/aboutData";

function AboutHero() {
  return (
    <section className="about-hero">
      <div className="container">
        <div className="about-hero-content">
          <span className="section-eyebrow">
            ABOUT COMENTS INDUSTRY
          </span>

          <h1>
            Experience Behind
            <span> Every Solution.</span>
          </h1>

          <p>
            Commercial kitchen, refrigeration and display
            equipment for businesses that serve every day.
          </p>

          <div className="about-hero-actions">
            <Link to="/products" className="btn btn-primary">
              Explore Our Products <FiArrowUpRight />
            </Link>

            <Link to="/contact" className="btn btn-outline">
              Contact Us
            </Link>
          </div>
        </div>

        <div className="about-hero-image">
          <img
            src={aboutImages.introduction}
            alt="Commercial display installation by Coments Industry"
          />

          <div className="about-hero-image-label">
            <span>COMENTS INDUSTRY</span>
            <span>ESTABLISHED 1992</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AboutHero;
