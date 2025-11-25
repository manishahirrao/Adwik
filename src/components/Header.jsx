import React, { useState } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "./ui/button";

const Header = ({ scrolled }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setMobileMenuOpen(false);
    }
  };

  return (
    <header className={`header ${scrolled ? "scrolled" : ""}`}>
      <div className="container header-content">
        <div className="logo-section">
          <img src="/adwik.png" alt="Logo" className="logo-image" />
          <h1 className="logo-text">ADWIK INDIA</h1>
          <p className="logo-subtitle">Digital Solutions</p>
        </div>

        <nav className="desktop-nav">
          <button onClick={() => scrollToSection("about")} className="nav-link">
            About
          </button>
          <button onClick={() => scrollToSection("services")} className="nav-link">
            Services
          </button>
          <button onClick={() => scrollToSection("portfolio")} className="nav-link">
            Portfolio
          </button>
          <button onClick={() => scrollToSection("why-choose-us")} className="nav-link">
            Why Us
          </button>
          <button onClick={() => scrollToSection("contact")} className="nav-link">
            Contact
          </button>
        </nav>

        <Button
          className="mobile-menu-btn"
          variant="ghost"
          size="icon"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </Button>
      </div>

      {mobileMenuOpen && (
        <div className="mobile-menu">
          <button onClick={() => scrollToSection("about")} className="mobile-nav-link">
            About
          </button>
          <button onClick={() => scrollToSection("services")} className="mobile-nav-link">
            Services
          </button>
          <button onClick={() => scrollToSection("portfolio")} className="mobile-nav-link">
            Portfolio
          </button>
          <button onClick={() => scrollToSection("why-choose-us")} className="mobile-nav-link">
            Why Us
          </button>
          <button onClick={() => scrollToSection("contact")} className="mobile-nav-link">
            Contact
          </button>
        </div>
      )}
    </header>
  );
};

export default Header;