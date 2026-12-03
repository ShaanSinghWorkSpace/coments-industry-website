
import { Link } from "react-router-dom";
import { FiArrowUpRight, FiArrowRight } from "react-icons/fi";
import { installationImages } from "../../data/homeData";

function Hero() {
  return (
    <section className="home-hero">
      <div className="container hero-inner">
        <div className="hero-content">
          <span className="hero-eyebrow">
            COMMERCIAL KITCHEN & REFRIGERATION EQUIPMENT
          </span>

          <h1>
            Equipment That
            <span> Works As Hard</span>
            As Your Business.
          </h1>

          <p className="hero-description">
            Commercial kitchen, refrigeration and display
            solutions built for the demands of modern food
            businesses.
          </p>

          <div className="hero-actions">
            <Link to="/products" className="btn btn-primary">
              Explore Products <FiArrowUpRight />
            </Link>

            <Link to="/contact" className="btn btn-outline">
              Enquire Now <FiArrowRight />
            </Link>
          </div>

          <div className="hero-bottom-note">
            <span className="hero-line" />
            <span>ENGINEERING COMMERCIAL EXCELLENCE</span>
          </div>
        </div>

        <div className="hero-visual">
          <img
            src={installationImages.hero}
            alt="Commercial display counter installation by Coments Industry"
          />

          <div className="hero-image-label">
            <span>COMENTS INDUSTRY</span>
            <span>EST. 1992</span>
          </div>

          <div className="hero-experience">
            <strong>1992</strong>
            <span>Established</span>
          </div>
        </div>
      </div>

      <div className="hero-index">
        <span>01</span>
        <span className="hero-index-line" />
        <span>07</span>
      </div>
    </section>
  );
}

export default Hero;
