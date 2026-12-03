
import { Link } from "react-router-dom";
import { FiArrowUpRight } from "react-icons/fi";
import Logo from "../common/Logo";
import { navigationLinks } from "../../data/navigation";

const productCategories = [
  "Display Counters",
  "Commercial Refrigeration",
  "Kitchen Equipment",
  "Bakery Equipment",
  "Stainless Steel Equipment",
];

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-main container">
        <div className="footer-brand">
          <Logo />

          <p>
            Commercial kitchen, refrigeration and display
            equipment engineered for businesses.
          </p>

          <span className="footer-established">
            ESTABLISHED 1992
          </span>
        </div>

        <div className="footer-column">
          <h3>Explore</h3>

          {navigationLinks.map((item) => (
            <Link key={item.path} to={item.path}>
              {item.label}
            </Link>
          ))}
        </div>

        <div className="footer-column">
          <h3>Product Categories</h3>

          {productCategories.map((category) => (
            <Link
              key={category}
              to="/products"
              state={{ category }}
            >
              {category}
            </Link>
          ))}
        </div>

        <div className="footer-column footer-contact">
          <h3>Get In Touch</h3>

          <p>Have a requirement for commercial equipment?</p>

          <Link to="/contact" className="footer-enquiry">
            Send An Enquiry <FiArrowUpRight />
          </Link>

          <span>Mohali, Punjab, India</span>
          <span>Phone: To be confirmed</span>
          <span>Email: To be confirmed</span>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <p>
            © {new Date().getFullYear()} Coments Industry.
            All rights reserved.
          </p>

          <span>Commercial Equipment Solutions</span>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
