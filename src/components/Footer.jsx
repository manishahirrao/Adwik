import React from "react";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer-content">
        <div className="footer-grid">
          <div className="footer-brand">
            <img src="/adwik.png" alt="Logo" className="logo-image" />
            <h3 className="footer-logo">ADWIK INDIA</h3>
            <p className="footer-tagline">One Click All Digital Solutions</p>
            <p className="footer-description">
              Empowering brands with creative digital strategies since 2025.
            </p>
          </div>

          <div className="footer-links">
            <h4 className="footer-heading">Quick Links</h4>
            <ul className="footer-list">
              <li>
                <button onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })} className="footer-link">
                  About Us
                </button>
              </li>
              <li>
                <button onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })} className="footer-link">
                  Services
                </button>
              </li>
              <li>
                <button onClick={() => document.getElementById('why-choose-us')?.scrollIntoView({ behavior: 'smooth' })} className="footer-link">
                  Why Choose Us
                </button>
              </li>
              <li>
                <button onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })} className="footer-link">
                  Contact
                </button>
              </li>
            </ul>
          </div>

          <div className="footer-services">
            <h4 className="footer-heading">Services</h4>
            <ul className="footer-list">
              <li className="footer-text">Website Development</li>
              <li className="footer-text">Social Media Marketing</li>
              <li className="footer-text">Performance Marketing</li>
              <li className="footer-text">SEO Optimization</li>
              <li className="footer-text">Graphic Designing</li>
            </ul>
          </div>

          <div className="footer-contact">
            <h4 className="footer-heading">Contact Info</h4>
            <ul className="footer-list">
              <li className="footer-text">+91-91743-60955</li>
              <li className="footer-text">contact@adwikindia.com</li>
              <li className="footer-text">www.adwikindia.com</li>
              <li className="footer-text">Bhopal, 462022</li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-copyright">
            © {new Date().getFullYear()} Adwikindia Managements. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;