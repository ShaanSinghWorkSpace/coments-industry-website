
import { Link } from "react-router-dom";
import { FiMessageCircle } from "react-icons/fi";

function FloatingCTA() {
  return (
    <Link
      to="/contact"
      className="floating-cta"
      aria-label="Make an enquiry"
      title="Make an enquiry"
    >
      <FiMessageCircle />
    </Link>
  );
}

export default FloatingCTA;
