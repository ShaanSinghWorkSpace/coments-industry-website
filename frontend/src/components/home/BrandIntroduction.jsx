
import { Link } from "react-router-dom";
import { FiArrowUpRight } from "react-icons/fi";
import { installationImages } from "../../data/homeData";

function BrandIntroduction() {
  return (
    <section className="brand-section section">
      <div className="container brand-grid">
        <div className="brand-image-wrap">
          <img
            src={installationImages.brand}
            alt="Commercial installation by Coments Industry"
            className="brand-image"
          />

          <div className="brand-image-caption">
            <span>BUILT FOR COMMERCIAL SPACES</span>
            <span>COMENTS INDUSTRY</span>
          </div>
        </div>

        <div className="brand-content">
          <span className="section-eyebrow">
            WHO WE ARE
          </span>

          <h2>
            Engineering
            <span> Commercial</span>
            Excellence.
          </h2>

          <p>
            Coments Industry specialises in commercial kitchen,
            refrigeration and display equipment for businesses
            that depend on reliable, practical equipment.
          </p>

          <p>
            Established in 1992, we bring decades of industry
            experience to the equipment and solutions we supply
            for commercial food environments.
          </p>

          <Link to="/about" className="text-link">
            Discover Our Company <FiArrowUpRight />
          </Link>

          <div className="brand-since">
            <strong>1992</strong>
            <span>OUR BEGINNING</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default BrandIntroduction;
