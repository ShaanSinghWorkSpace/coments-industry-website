
import { useEffect } from "react";
import { NavLink } from "react-router-dom";
import { FiX } from "react-icons/fi";
import { navigationLinks } from "../../data/navigation";
import Button from "../common/Button";

function MobileNav({ isOpen, onClose }) {
  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  useEffect(() => {
    function handleEscape(event) {
      if (event.key === "Escape") {
        onClose();
      }
    }

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, [onClose]);

  return (
    <>
      <div
        className={`mobile-overlay ${isOpen ? "show" : ""}`}
        onClick={onClose}
        aria-hidden="true"
      />

      <div
        className={`mobile-nav ${isOpen ? "open" : ""}`}
        aria-hidden={!isOpen}
        inert={!isOpen}
      >
        <div className="mobile-nav-header">
          <span>MENU</span>

          <button
            type="button"
            className="mobile-close"
            onClick={onClose}
            aria-label="Close navigation menu"
          >
            <FiX />
          </button>
        </div>

        <nav aria-label="Mobile navigation">
          {navigationLinks.map((item, index) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === "/"}
              className={({ isActive }) =>
                `mobile-nav-link ${isActive ? "active" : ""}`
              }
              onClick={onClose}
            >
              <span>0{index + 1}</span>
              {item.label}
            </NavLink>
          ))}
        </nav>

        <Button to="/contact" onClick={onClose} block>
          Make An Enquiry
        </Button>
      </div>
    </>
  );
}

export default MobileNav;
