
import { Link } from "react-router-dom";
import { FiArrowUpRight } from "react-icons/fi";
import { companyInfo, aboutImages } from "../../data/aboutData";

function CompanyIntroduction() {
  return (
    <section className="about-introduction section">
      <div className="container about-intro-grid">
        <div className="about-intro-image">
          <img
            src={aboutImages.history}
            alt="Commercial installation by Coments Industry"
            loading="lazy"
          />

          <span>COMMERCIAL EQUIPMENT SOLUTIONS</span>
        </div>

        <div className="about-intro-content">
          <span className="section-eyebrow">
            WHO WE ARE
          </span>

          <h2>
            Engineering
            <span> Commercial Excellence.</span>
          </h2>

          <p>{companyInfo.introduction}</p>

          <p>{companyInfo.description}</p>

          <Link to="/products" className="text-link">
            Explore Our Equipment <FiArrowUpRight />
          </Link>

          <div className="about-intro-year">
            <strong>1992</strong>
            <span>YEAR ESTABLISHED</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default CompanyIntroduction;
