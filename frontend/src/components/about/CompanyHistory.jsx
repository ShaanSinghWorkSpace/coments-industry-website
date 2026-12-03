
import { companyMilestones, aboutImages } from "../../data/aboutData";

function CompanyHistory() {
  return (
    <section className="company-history section">
      <div className="container">
        <div className="history-heading">
          <div>
            <span className="section-eyebrow">
              OUR JOURNEY
            </span>

            <h2>
              A Foundation
              <span> Established in 1992.</span>
            </h2>
          </div>

          <p>
            Coments Industry's story begins in 1992.
            Its history and future milestones can be
            explored as the company profile develops.
          </p>
        </div>

        <div className="history-layout">
          <div className="history-image">
            <img
              src={aboutImages.installations}
              alt="Commercial equipment installation"
              loading="lazy"
            />
          </div>

          <div className="history-timeline">
            {companyMilestones.map((milestone) => (
              <div className="history-item" key={milestone.year}>
                <span className="history-dot" />

                <strong>{milestone.year}</strong>

                <h3>{milestone.title}</h3>

                <p>{milestone.description}</p>
              </div>
            ))}

            <div className="history-current">
              <span>THE JOURNEY CONTINUES</span>
              <p>
                Further company milestones can be added
                once verified historical information is supplied.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default CompanyHistory;
