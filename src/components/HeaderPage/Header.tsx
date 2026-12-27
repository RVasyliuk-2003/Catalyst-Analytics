import style from "./header.module.scss";
import logo from "./../../assets/images/logo.webp";

import { Link, NavLink } from "react-router-dom";
import { useEffect, useState } from "react";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className={style.header}>
      <nav className={style.nav}>
        <Link to="/" className={style.nav__logo}>
          <img src={logo} alt="Logo" />
          <p className={style.nav__logo_text}>
            Catalyst <br /> Analytics
          </p>
        </Link>

        <div id="mobile-navigation" className={`${style.nav__links} ${menuOpen ? style.nav__linksOpen : ""}`}>
          <NavLink to="/" onClick={closeMenu}>Home</NavLink>
          <NavLink to="/services" onClick={closeMenu}>Services</NavLink>
          <NavLink to="/portfolio" onClick={closeMenu}>Portfolio</NavLink>
          <NavLink to="/about-us" onClick={closeMenu}>About Us</NavLink>
          <NavLink to="/career" onClick={closeMenu}>Career</NavLink>
          <NavLink
            to="/contact-us"
            className={({ isActive }) =>
              `${style.nav__mobileContact} ${isActive ? style.nav__active : ""}`
            }
            onClick={closeMenu}
          >
            Contact Us
          </NavLink>
        </div>

        <Link to="/contact-us" className={style.nav__contactButton}>
          Contact Us
        </Link>
        <button
          className={style.nav__menuButton}
          type="button"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
          <span />
        </button>
      </nav>
    </header>
  );
};

export default Header;
