
import { Link } from "react-router-dom";
import { FiArrowUpRight } from "react-icons/fi";
import { companyStrengths } from "../../data/aboutData";

function WhyChooseUs() {
  return (
    <section className="why-coments-section section">
      <div className="container">
        <div className="why-coments-heading">
          <span className="section-eyebrow">
            WHY COMENTS INDUSTRY
          </span>

          <h2>
            The Right Equipment
            <span> Starts with the Right Partner.</span>
          </h2>

          <p>
            Explore the company's background, equipment
            range and approach to commercial requirements.
          </p>
        </div>

        <div className="why-coments-grid">
          {companyStrengths.map((item) => (
            <article className="why-coments-card" key={item.number}>
              <span>{item.number}</span>

              <h3>{item.title}</h3>

              <p>{item.description}</p>
            </article>
          ))}
        </div>

        <div className="why-coments-cta">
          <div>
            <h3>Have a commercial equipment requirement?</h3>
            <p>Let's discuss what your business needs.</p>
          </div>

          <Link to="/contact" className="btn btn-primary">
            Contact Coments <FiArrowUpRight />
          </Link>
        </div>
      </div>
    </section>
  );
}

export default WhyChooseUs;
