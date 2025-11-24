import React from "react";
import { ArrowRight } from "lucide-react";
import { Button } from "./ui/button";

const Hero = () => {
  const scrollToContact = () => {
    const element = document.getElementById("contact");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="hero-section">
      <div className="hero-background">
        <img
          src="https://images.unsplash.com/photo-1709281847802-9aef10b6d4bf?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2Mzl8MHwxfHNlYXJjaHwxfHxkaWdpdGFsJTIwYWdlbmN5JTIwd29ya3NwYWNlfGVufDB8fHx8MTc2NDAwMTU0OXww&ixlib=rb-4.1.0&q=85"
          alt="Digital Agency Workspace"
          className="hero-image"
        />
        <div className="hero-overlay"></div>
      </div>

      <div className="container hero-content">
        <div className="hero-text-wrapper">
          <h1 className="hero-title animate-fade-in-up">
            ONE CLICK
            <br />
            ALL DIGITAL
            <br />
            SOLUTIONS
          </h1>
          <p className="hero-description animate-fade-in-up animation-delay-1">
            We empower brands with smart, creative digital strategies that build
            identity, spark engagement, and leave a lasting impact.
          </p>
          <div className="hero-cta animate-fade-in-up animation-delay-2">
            <Button onClick={scrollToContact} className="btn-primary btn-large">
              Get Started
              <ArrowRight className="ml-2" size={20} />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;