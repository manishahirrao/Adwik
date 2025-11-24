import React from "react";
import {
  Globe,
  Share2,
  TrendingUp,
  Search,
  MapPin,
  Video,
  Palette,
  Award,
  ShoppingCart,
} from "lucide-react";
import { Card, CardContent } from "./ui/card";

const Services = () => {
  const services = [
    {
      icon: <Globe size={40} />,
      title: "Website Development",
      description:
        "Custom built websites, redesigns, maintenance, and e-commerce solutions that reflect your brand and achieve your goals.",
      features: ["Custom Design", "Responsive Layout", "E-commerce", "Maintenance"],
    },
    {
      icon: <Share2 size={40} />,
      title: "Social Media Marketing",
      description:
        "Effective digital marketing plans with content creation, paid advertising, and strategies that drive consistent results.",
      features: ["Content Creation", "Paid Ads", "Brand Strategy", "Engagement"],
    },
    {
      icon: <TrendingUp size={40} />,
      title: "Performance Marketing",
      description:
        "Data-driven strategies for online business growth across Meta Ads, Google Ads, and LinkedIn Ads platforms.",
      features: ["Meta Ads", "Google Ads", "LinkedIn Ads", "Analytics"],
    },
    {
      icon: <Search size={40} />,
      title: "SEO Optimization",
      description:
        "Boost your online presence with keyword research, on-page optimization, technical SEO, and strategic backlink building.",
      features: ["Keyword Research", "On-Page SEO", "Technical SEO", "Link Building"],
    },
    {
      icon: <MapPin size={40} />,
      title: "Google My Business",
      description:
        "Full GMB setup and optimization to help people easily find and trust your business on Google Maps and local search.",
      features: ["Profile Setup", "Review Strategy", "Local SEO", "Insights"],
    },
    {
      icon: <Video size={40} />,
      title: "Video Editing & Shooting",
      description:
        "Professional video editing with seamless transitions, sound design, color correction, and formats for every platform.",
      features: ["Professional Editing", "Color Grading", "Sound Design", "Multi-Format"],
    },
    {
      icon: <Palette size={40} />,
      title: "Graphic Designing",
      description:
        "Eye-catching visuals for social media, posters, brochures, billboards, and custom designs that amplify your identity.",
      features: ["Social Media", "Print Design", "Branding", "Infographics"],
    },
    {
      icon: <Award size={40} />,
      title: "Logo Making",
      description:
        "Distinct and memorable logo concepts with tailored color palettes, high-resolution files, and comprehensive style guides.",
      features: ["Unique Concepts", "Brand Colors", "Style Guide", "High-Res Files"],
    },
    {
      icon: <ShoppingCart size={40} />,
      title: "E-Commerce Setup",
      description:
        "Complete e-commerce account creation and management for Amazon, Flipkart, Meesho, including product uploads and catalogues.",
      features: ["Account Setup", "Product Upload", "Catalogue", "Management"],
    },
  ];

  return (
    <section id="services" className="services-section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">OUR SERVICES</h2>
          <div className="title-underline"></div>
          <p className="section-subtitle">
            Comprehensive digital solutions tailored to your business needs
          </p>
        </div>

        <div className="services-grid">
          {services.map((service, index) => (
            <Card key={index} className={`service-card animate-on-scroll animation-delay-${index % 3}`}>
              <CardContent className="service-card-content">
                <div className="service-icon-wrapper">{service.icon}</div>
                <h3 className="service-title">{service.title}</h3>
                <p className="service-description">{service.description}</p>
                <div className="service-features">
                  {service.features.map((feature, idx) => (
                    <span key={idx} className="feature-badge">
                      {feature}
                    </span>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;