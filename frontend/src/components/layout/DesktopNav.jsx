
import { NavLink } from "react-router-dom";
import { navigationLinks } from "../../data/navigation";
import Button from "../common/Button";

function DesktopNav() {
  return (
    <div className="desktop-nav">
      <nav aria-label="Main navigation">
        {navigationLinks.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.path === "/"}
            className={({ isActive }) =>
              `nav-link ${isActive ? "active" : ""}`
            }
          >
            {item.label}
          </NavLink>
        ))}
      </nav>

      <Button to="/contact" className="nav-cta">
        Get In Touch
      </Button>
    </div>
  );
}

export default DesktopNav;
