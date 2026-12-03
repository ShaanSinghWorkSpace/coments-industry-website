
import { FiCheckCircle, FiShield } from "react-icons/fi";
import { companyInfo } from "../../data/aboutData";

function QualitySection() {
  return (
    <section className="quality-section section">
      <div className="container quality-grid">
        <div className="quality-content">
          <span className="section-eyebrow">
            QUALITY & STANDARDS
          </span>

          <h2>
            Quality Matters
            <span> at Every Stage.</span>
          </h2>

          <p>{companyInfo.qualityDescription}</p>

          <div className="quality-points">
            <div>
              <FiCheckCircle />
              <span>Product requirements and specifications</span>
            </div>

            <div>
              <FiCheckCircle />
              <span>Equipment details and configurations</span>
            </div>

            <div>
              <FiCheckCircle />
              <span>Quality documentation available on confirmation</span>
            </div>
          </div>
        </div>

        <div className="certification-placeholder">
          <div className="certification-icon">
            <FiShield />
          </div>

          <span>CERTIFICATION INFORMATION</span>

          <h3>ISO Certification</h3>

          <p>
            {companyInfo.certificationStatus}
          </p>

          <div className="certification-status">
            DOCUMENTATION AWAITED
          </div>
        </div>
      </div>
    </section>
  );
}

export default QualitySection;
