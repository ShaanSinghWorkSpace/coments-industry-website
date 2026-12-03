
import { Link } from "react-router-dom";
import logo from "../../assets/branding/coments-logo.png";

function Logo({ className = "" }) {
  return (
    <Link
      to="/"
      className={`logo ${className}`}
      aria-label="Coments Industry Home"
    >
      <img src={logo} alt="Coments Industry" />
    </Link>
  );
}

export default Logo;
