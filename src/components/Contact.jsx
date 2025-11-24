import React from "react";
import { Phone, Mail, MapPin, Facebook, Instagram, Linkedin } from "lucide-react";
import { Card, CardContent } from "./ui/card";

const Contact = () => {
  return (
    <section id="contact" className="contact-section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">GET IN TOUCH</h2>
          <div className="title-underline"></div>
          <p className="section-subtitle">
            Ready to take your brand to the next level? Let's talk!
          </p>
        </div>

        <div className="contact-grid">
          <Card className="contact-card animate-on-scroll">
            <CardContent className="contact-card-content">
              <div className="contact-icon-wrapper">
                <Phone size={32} />
              </div>
              <h3 className="contact-card-title">Call Us</h3>
              <a href="tel:+919174360955" className="contact-link">
                +91-91743-60955
              </a>
            </CardContent>
          </Card>

          <Card className="contact-card animate-on-scroll animation-delay-1">
            <CardContent className="contact-card-content">
              <div className="contact-icon-wrapper">
                <Mail size={32} />
              </div>
              <h3 className="contact-card-title">Email Us</h3>
              <a href="mailto:contact@adwikindia.com" className="contact-link">
                contact@adwikindia.com
              </a>
            </CardContent>
          </Card>

          <Card className="contact-card animate-on-scroll animation-delay-2">
            <CardContent className="contact-card-content">
              <div className="contact-icon-wrapper">
                <MapPin size={32} />
              </div>
              <h3 className="contact-card-title">Visit Us</h3>
              <p className="contact-text">
                M-04 Patel Nagar Raisen Road
                <br />
                Bhopal, 462022
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="social-section animate-on-scroll">
          <h3 className="social-title">Follow Us</h3>
          <div className="social-links">
            <a
              href="https://facebook.com/adwikindia"
              target="_blank"
              rel="noopener noreferrer"
              className="social-icon"
              aria-label="Facebook"
            >
              <Facebook size={24} />
            </a>
            <a
              href="https://instagram.com/adwikindia"
              target="_blank"
              rel="noopener noreferrer"
              className="social-icon"
              aria-label="Instagram"
            >
              <Instagram size={24} />
            </a>
            <a
              href="https://linkedin.com/company/adwikindia"
              target="_blank"
              rel="noopener noreferrer"
              className="social-icon"
              aria-label="LinkedIn"
            >
              <Linkedin size={24} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;