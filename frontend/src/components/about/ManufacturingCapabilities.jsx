
import { Link } from "react-router-dom";
import {
  FiArrowUpRight,
  FiSettings,
  FiLayers,
  FiTool,
} from "react-icons/fi";
import { companyInfo } from "../../data/aboutData";

const capabilities = [
  {
    icon: FiSettings,
    title: "Commercial Equipment",
    description:
      "Explore equipment designed for commercial kitchen and food retail environments.",
  },
  {
    icon: FiLayers,
    title: "Display Solutions",
    description:
      "Display and refrigeration equipment for bakeries, sweet shops and food businesses.",
  },
  {
    icon: FiTool,
    title: "Equipment Requirements",
    description:
      "Discuss equipment specifications and configurations directly with the company.",
  },
];

function ManufacturingCapabilities() {
  return (
    <section className="manufacturing-about section">
      <div className="container">
        <div className="manufacturing-about-heading">
          <div>
            <span className="section-eyebrow">
              OUR CAPABILITIES
            </span>

            <h2>
              Equipment for
              <span> Commercial Environments.</span>
            </h2>
          </div>

          <p>{companyInfo.manufacturingDescription}</p>
        </div>

        <div className="manufacturing-about-grid">
          {capabilities.map((item, index) => {
            const Icon = item.icon;

            return (
              <article className="manufacturing-about-card" key={item.title}>
                <span>0{index + 1}</span>

                <Icon />

                <h3>{item.title}</h3>

                <p>{item.description}</p>
              </article>
            );
          })}
        </div>

        <div className="factory-placeholder">
          <div className="factory-placeholder-content">
            <span>MANUFACTURING FACILITY</span>

            <h3>
              A Closer Look at
              <span> Our Operations.</span>
            </h3>

            <p>
              Factory and manufacturing photographs will be
              added once verified company material is supplied.
            </p>

            <Link to="/contact" className="text-link">
              Discuss Your Requirements <FiArrowUpRight />
            </Link>
          </div>

          <div className="factory-placeholder-visual">
            <FiSettings />
            <span>FACTORY PHOTOGRAPH PLACEHOLDER</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ManufacturingCapabilities;
