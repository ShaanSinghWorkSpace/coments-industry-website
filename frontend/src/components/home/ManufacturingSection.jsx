
import { Link } from "react-router-dom";
import {
  FiArrowUpRight,
  FiSettings,
  FiLayers,
  FiCheckCircle,
} from "react-icons/fi";

const capabilities = [
  {
    icon: FiSettings,
    title: "Commercial Functionality",
    description:
      "Equipment designed around the practical needs of commercial food businesses.",
  },
  {
    icon: FiLayers,
    title: "Purposeful Solutions",
    description:
      "Equipment and display solutions for different commercial requirements.",
  },
  {
    icon: FiCheckCircle,
    title: "Quality Focus",
    description:
      "A focus on functional equipment, finishing and dependable service.",
  },
];

function ManufacturingSection() {
  return (
    <section className="manufacturing-section section">
      <div className="container">
        <div className="manufacturing-top">
          <div>
            <span className="section-eyebrow">
              OUR APPROACH
            </span>

            <h2>
              Built Around
              <span> Your Business.</span>
            </h2>
          </div>

          <p>
            Commercial environments need equipment that
            supports everyday operations. Our focus is on
            practical solutions for the demands of food
            businesses.
          </p>
        </div>

        <div className="capability-grid">
          {capabilities.map((item, index) => {
            const Icon = item.icon;

            return (
              <div className="capability-card" key={item.title}>
                <span className="capability-index">
                  0{index + 1}
                </span>

                <Icon className="capability-icon" />

                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            );
          })}
        </div>

        <Link to="/about" className="manufacturing-link">
          Learn More About Coments <FiArrowUpRight />
        </Link>
      </div>
    </section>
  );
}

export default ManufacturingSection;
