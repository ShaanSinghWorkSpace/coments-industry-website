
import { Link } from "react-router-dom";
import { FiArrowUpRight } from "react-icons/fi";
import SectionHeader from "../common/SectionHeader";
import { installationGallery, installationImages } from "../../data/homeData";

function InstallationsSection() {
  return (
    <section className="installations-section section">
      <div className="container">
        <div className="installations-heading">
          <SectionHeader
            eyebrow="SELECTED INSTALLATIONS"
            title="Our Work in the Real World."
            description="A look at commercial display and equipment installations completed for real business environments."
          />

          <Link to="/projects" className="text-link">
            View All Projects <FiArrowUpRight />
          </Link>
        </div>

        <div className="installation-feature">
          <div className="installation-feature-image">
            <img
              src={installationImages.featured}
              alt="Featured commercial installation"
            />

            <span>FEATURED INSTALLATION</span>
          </div>

          <div className="installation-feature-content">
            <span className="section-eyebrow">
              COMMERCIAL DISPLAY
            </span>

            <h3>
              Designed for
              <span> Everyday Business.</span>
            </h3>

            <p>
              Explore examples of our commercial display and
              refrigeration installations.
            </p>

            <Link to="/projects" className="text-link">
              Explore Installations <FiArrowUpRight />
            </Link>
          </div>
        </div>

        <div className="installation-grid">
          {installationGallery.map((item) => (
            <div className="installation-card" key={item.title}>
              <div className="installation-card-image">
                <img src={item.image} alt={item.title} />
              </div>

              <span>{item.category}</span>
              <h3>{item.title}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default InstallationsSection;
