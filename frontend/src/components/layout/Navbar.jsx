
import { useState } from "react";
import { FiMenu } from "react-icons/fi";
import Logo from "../common/Logo";
import DesktopNav from "./DesktopNav";
import MobileNav from "./MobileNav";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const closeMenu = () => setIsOpen(false);

  return (
    <header className="site-header">
      <div className="navbar container">
        <Logo />

        <DesktopNav />

        <button
          type="button"
          className="mobile-menu-toggle"
          onClick={() => setIsOpen(true)}
          aria-label="Open navigation menu"
          aria-expanded={isOpen}
          aria-controls="mobile-navigation"
        >
          <FiMenu />
        </button>
      </div>

      <MobileNav isOpen={isOpen} onClose={closeMenu} />
    </header>
  );
}

export default Navbar;
