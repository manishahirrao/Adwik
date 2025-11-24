import React from "react";
import { Target, Eye } from "lucide-react";

const About = () => {
  return (
    <section id="about" className="about-section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">ABOUT US</h2>
          <div className="title-underline"></div>
        </div>

        <div className="about-content">
          <div className="about-text animate-on-scroll">
            <p className="about-description">
              Welcome to <span className="highlight">Adwikindia</span> — One click all solutions.
            </p>
            <p className="about-description">
              We started this February in 2025 with one simple goal: to help brands grow
              in a way that feels real, meaningful, and sustainable. We're not here to
              just follow trends — we're here to understand your story, your audience,
              and what makes your brand truly stand out.
            </p>
            <p className="about-description">
              Everything we create is rooted in thoughtful, honest collaboration, and a
              shared passion for doing great work together. Operating under Adwikindia
              Managements (a GST-registered firm), we bring a personal touch to every
              project — because we believe real results come from real connections.
            </p>
          </div>

          <div className="mission-vision-grid">
            <div className="mission-card animate-on-scroll">
              <div className="card-icon-wrapper">
                <Target size={40} className="card-icon" />
              </div>
              <h3 className="card-title">OUR MISSION</h3>
              <p className="card-text">
                We aim to empower every brand with smart, creative digital strategies
                that build identity, spark engagement, and leave a lasting impact.
              </p>
            </div>

            <div className="vision-card animate-on-scroll animation-delay-1">
              <div className="card-icon-wrapper">
                <Eye size={40} className="card-icon" />
              </div>
              <h3 className="card-title">OUR VISION</h3>
              <p className="card-text">
                We see a future where every business, no matter its size, can grow and
                thrive online with the right mix of creativity, strategy, and technology.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;