import React from "react";
import { Target, Eye, Award, Users, Zap, TrendingUp } from "lucide-react";

const About = () => {
  return (
    <section id="about" className="about-section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">ABOUT US</h2>
          <div className="title-underline"></div>
        </div>

        <div className="about-content">

          <div className="about-stats animate-on-scroll animation-delay-1">
            <div className="stat-item">
              <div className="stat-number">15+</div>
              <div className="stat-label">Client Partnerships</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">100K+</div>
              <div className="stat-label">Social Media Reach</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">6+</div>
              <div className="stat-label">Core Services</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">98%</div>
              <div className="stat-label">Client Retention</div>
            </div>
          </div>

          

          <div className="values-grid">
            <div className="value-card animate-on-scroll">
              <div className="card-icon-wrapper">
                <Target size={40} className="card-icon" />
              </div>
              <h3 className="card-title">MISSION</h3>
              <p className="card-text">
                To empower businesses with cutting-edge digital solutions that deliver measurable growth, exceptional brand visibility, and sustainable competitive advantages in today's dynamic digital ecosystem.
              </p>
            </div>

            <div className="value-card animate-on-scroll animation-delay-1">
              <div className="card-icon-wrapper">
                <Eye size={40} className="card-icon" />
              </div>
              <h3 className="card-title">VISION</h3>
              <p className="card-text">
                To become India's most trusted digital transformation partner, renowned for innovative strategies, exceptional creative execution, and proven success in elevating businesses to market leadership positions.
              </p>
            </div>

            <div className="value-card animate-on-scroll animation-delay-2">
              <div className="card-icon-wrapper">
                <Award size={40} className="card-icon" />
              </div>
              <h3 className="card-title">EXPERTISE</h3>
              <p className="card-text">
                Expertise spanning full-stack digital solutions: custom web development, strategic social media management, advanced SEO optimization, performance marketing, and comprehensive brand strategy across diverse industry verticals.
              </p>
            </div>
          </div>

          <div className="expertise-section animate-on-scroll animation-delay-3">
            <h3 className="expertise-title">The Adwikindia Advantage</h3>
            <div className="expertise-grid">
              <div className="expertise-item">
                <Users className="expertise-icon" />
                <div className="expertise-content">
                  <h4 className="expertise-heading">Strategic Expertise</h4>
                  <p className="expertise-text">Elite digital specialists with proven success across multiple industry verticals and cutting-edge technologies</p>
                </div>
              </div>
              <div className="expertise-item">
                <Zap className="expertise-icon" />
                <div className="expertise-content">
                  <h4 className="expertise-heading">Agile Execution</h4>
                  <p className="expertise-text">Rapid implementation with real-time optimization and performance-driven results that exceed expectations</p>
                </div>
              </div>
              <div className="expertise-item">
                <TrendingUp className="expertise-icon" />
                <div className="expertise-content">
                  <h4 className="expertise-heading">Growth Partnership</h4>
                  <p className="expertise-text">Long-term strategic partnerships focused on sustainable growth and measurable business transformation</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;