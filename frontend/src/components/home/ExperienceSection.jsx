
import { Link } from "react-router-dom";
import { FiArrowUpRight } from "react-icons/fi";

const stats = [
  {
    value: "1992",
    label: "Year Established",
  },
  {
    value: "30+",
    label: "Years of Industry Experience",
  },
  {
    value: "Mohali",
    label: "Punjab, India",
  },
];

function ExperienceSection() {
  return (
    <section className="experience-section section">
      <div className="container">
        <div className="experience-heading">
          <div>
            <span className="section-eyebrow">
              EXPERIENCE THAT MATTERS
            </span>

            <h2>
              Three Decades of
              <span> Industry Experience.</span>
            </h2>
          </div>

          <Link to="/about" className="experience-link">
            Our Story <FiArrowUpRight />
          </Link>
        </div>

        <div className="experience-stats">
          {stats.map((stat) => (
            <div className="experience-stat" key={stat.label}>
              <strong>{stat.value}</strong>
              <span>{stat.label}</span>
            </div>
          ))}
        </div>

        <p className="experience-note">
          Established in 1992, Coments Industry serves the
          commercial equipment sector from Mohali, Punjab.
        </p>
      </div>
    </section>
  );
}

export default ExperienceSection;
