
import { Link } from "react-router-dom";
import { FiArrowUpRight } from "react-icons/fi";

function FinalCTA() {
  return (
    <section className="final-cta-section">
      <div className="container final-cta-content">
        <span className="section-eyebrow">
          HAVE A REQUIREMENT?
        </span>

        <h2>
          Let's Build
          <span> Something Together.</span>
        </h2>

        <p>
          Looking for commercial kitchen, display or
          refrigeration equipment? Let's discuss your
          requirements.
        </p>

        <div className="final-cta-actions">
          <Link to="/contact" className="btn btn-primary">
            Make An Enquiry <FiArrowUpRight />
          </Link>

          <Link to="/products" className="final-cta-link">
            Explore Products
          </Link>
        </div>

        <span className="final-cta-bottom">
          COMENTS INDUSTRY · ESTABLISHED 1992
        </span>
      </div>
    </section>
  );
}

export default FinalCTA;
