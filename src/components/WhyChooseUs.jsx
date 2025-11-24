import React from "react";
import {
  Lightbulb,
  Users,
  HeadphonesIcon,
  Zap,
  TrendingUp,
  Sparkles,
  DollarSign,
} from "lucide-react";
import { Card, CardContent } from "./ui/card";

const WhyChooseUs = () => {
  const reasons = [
    {
      icon: <Lightbulb size={36} />,
      title: "Creative + Strategic Approach",
      description:
        "We blend original ideas with smart strategy to deliver campaigns that truly perform.",
    },
    {
      icon: <Users size={36} />,
      title: "Customised Solutions",
      description:
        "Every brand is unique — we tailor our work to match your identity, audience, and goals.",
    },
    {
      icon: <HeadphonesIcon size={36} />,
      title: "Consistent Support",
      description:
        "From concept to execution, we stay connected and responsive throughout the process.",
    },
    {
      icon: <Zap size={36} />,
      title: "Skilled & Passionate Team",
      description:
        "Designers, marketers, and storytellers — all aligned to elevate your brand experience.",
    },
    {
      icon: <TrendingUp size={36} />,
      title: "Result-Oriented Work",
      description:
        "Our focus is on creating real impact through measurable growth and engagement.",
    },
    {
      icon: <Sparkles size={36} />,
      title: "Fresh Content Ideas",
      description:
        "We keep your brand relevant with trending concepts and creative formats that connect.",
    },
    {
      icon: <DollarSign size={36} />,
      title: "Flexible Pricing",
      description:
        "Professional services with pricing models that fit your budget and scope.",
    },
  ];

  return (
    <section id="why-choose-us" className="why-choose-us-section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">WHY CHOOSE ADWIKINDIA</h2>
          <div className="title-underline"></div>
          <p className="section-subtitle">
            We bring creativity, strategy, and dedication to every project
          </p>
        </div>

        <div className="why-choose-grid">
          {reasons.map((reason, index) => (
            <Card key={index} className={`why-card animate-on-scroll animation-delay-${index % 3}`}>
              <CardContent className="why-card-content">
                <div className="why-icon-wrapper">{reason.icon}</div>
                <h3 className="why-title">{reason.title}</h3>
                <p className="why-description">{reason.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="cta-banner animate-on-scroll">
          <img
            src="https://images.unsplash.com/photo-1759844197486-5b3612c7d534?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzF8MHwxfHNlYXJjaHwyfHx0ZWFtJTIwY29sbGFib3JhdGlvbiUyMHRlY2hub2xvZ3l8ZW58MHx8fHwxNzY0MDAxNTU1fDA&ixlib=rb-4.1.0&q=85"
            alt="Team Collaboration"
            className="cta-image"
          />
          <div className="cta-overlay"></div>
          <div className="cta-content">
            <h3 className="cta-title">Let's Build Your Digital Future, Together</h3>
            <p className="cta-subtitle">CREATIVE • STRATEGIC • IMPACTFUL</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;