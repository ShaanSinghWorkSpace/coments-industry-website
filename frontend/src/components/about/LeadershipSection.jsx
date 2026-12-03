
import { companyInfo } from "../../data/aboutData";

function LeadershipSection() {
  return (
    <section className="leadership-section section">
      <div className="container leadership-grid">
        <div className="leadership-heading">
          <span className="section-eyebrow">
            LEADERSHIP
          </span>

          <h2>
            Guided by
            <span> Experience.</span>
          </h2>

          <p>
            Leadership plays an important role in shaping
            the direction and development of a business.
          </p>
        </div>

        <div className="leadership-profile">
          <div className="leadership-photo-placeholder">
            <span>LEADERSHIP PHOTOGRAPH</span>
            <small>PHOTO TO BE PROVIDED</small>
          </div>

          <div className="leadership-info">
            <span>CHIEF EXECUTIVE OFFICER</span>

            <h3>{companyInfo.leader}</h3>

            <p>{companyInfo.leadershipDescription}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default LeadershipSection;
