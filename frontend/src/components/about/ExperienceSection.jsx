
import { Link } from "react-router-dom";
import { FiArrowUpRight } from "react-icons/fi";

const experienceStats = [
  {
    value: "1992",
    label: "Year Established",
  },
  {
    value: "30+",
    label: "Years Since Establishment",
  },
  {
    value: "Mohali",
    label: "Punjab, India",
  },
];

function ExperienceSection() {
  return (
    <section className="about-experience section">
      <div className="container">
        <div className="about-experience-heading">
          <span className="section-eyebrow">
            EXPERIENCE & BACKGROUND
          </span>

          <h2>
            A Business Built
            <span> Over Decades.</span>
          </h2>

          <p>
            Established in 1992, Coments Industry has a
            long-standing presence in the commercial
            equipment sector.
          </p>
        </div>

        <div className="about-experience-stats">
          {experienceStats.map((stat) => (
            <div className="about-experience-stat" key={stat.label}>
              <strong>{stat.value}</strong>
              <span>{stat.label}</span>
            </div>
          ))}
        </div>

        <Link to="/products" className="experience-explore-link">
          Explore Our Product Range <FiArrowUpRight />
        </Link>
      </div>
    </section>
  );
}

export default ExperienceSection;
