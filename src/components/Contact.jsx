import React, { useState } from "react";
import { Phone, Mail, MapPin, Facebook, Instagram, Linkedin, Send, Clock, Award, Target } from "lucide-react";
import { Card, CardContent } from "./ui/card";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('');

    // Simulate form submission
    setTimeout(() => {
      setSubmitStatus('Thank you for your message! We\'ll get back to you within 24 hours.');
      setFormData({ name: '', email: '', phone: '', service: '', message: '' });
      setIsSubmitting(false);
    }, 2000);
  };

  return (
    <section id="contact" className="contact-section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">START YOUR DIGITAL TRANSFORMATION</h2>
          <div className="title-underline"></div>
          <p className="section-subtitle">
            Ready to elevate your brand? Let's create something extraordinary together. Our team is here to turn your vision into reality.
          </p>
        </div>

        <div className="contact-main-grid">
          {/* Contact Information */}
          <div className="contact-info-section">
            <div className="contact-intro animate-on-scroll">
              <h3 className="contact-intro-title">Let's Build Your Success Story</h3>
              <p className="contact-intro-text">
                At Adwikindia, we don't just provide services — we build partnerships. Whether you're looking to launch a new website, dominate social media, or transform your digital presence, our expert team is ready to deliver exceptional results.
              </p>
            </div>

            <div className="contact-cards animate-on-scroll">
              <Card className="contact-info-card">
                <CardContent className="contact-info-content">
                  <div className="contact-icon-wrapper">
                    <Phone size={24} />
                  </div>
                  <div>
                    <h4 className="contact-info-title">Call Us</h4>
                    <p className="contact-info-text">+91-91743-60955</p>
                    <p className="contact-info-subtext">Mon-Fri: 9AM-7PM</p>
                  </div>
                </CardContent>
              </Card>

              <Card className="contact-info-card">
                <CardContent className="contact-info-content">
                  <div className="contact-icon-wrapper">
                    <Mail size={24} />
                  </div>
                  <div>
                    <h4 className="contact-info-title">Email Us</h4>
                    <p className="contact-info-text">contact@adwikindia.com</p>
                    <p className="contact-info-subtext">24/7 Support</p>
                  </div>
                </CardContent>
              </Card>

              <Card className="contact-info-card">
                <CardContent className="contact-info-content">
                  <div className="contact-icon-wrapper">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <h4 className="contact-info-title">Visit Us</h4>
                    <p className="contact-info-text">M-04 Patel Nagar, Raisen Road</p>
                    <p className="contact-info-subtext">Bhopal, 462022</p>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Why Contact Us */}
            <div className="why-contact-section animate-on-scroll animation-delay-1">
              <h4 className="why-contact-title">Why Partner With Us?</h4>
              <div className="why-contact-grid">
                <div className="why-contact-item">
                  <Target className="why-contact-icon" />
                  <div>
                    <h5 className="why-contact-heading">Strategic Approach</h5>
                    <p className="why-contact-text">Data-driven strategies tailored to your unique business goals</p>
                  </div>
                </div>
                <div className="why-contact-item">
                  <Clock className="why-contact-icon" />
                  <div>
                    <h5 className="why-contact-heading">Quick Turnaround</h5>
                    <p className="why-contact-text">Rapid implementation with measurable results</p>
                  </div>
                </div>
                <div className="why-contact-item">
                  <Award className="why-contact-icon" />
                  <div>
                    <h5 className="why-contact-heading">Proven Excellence</h5>
                    <p className="why-contact-text">15+ successful client partnerships across diverse industries</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="contact-form-section animate-on-scroll animation-delay-2">
            <Card className="contact-form-card">
              <CardContent className="contact-form-content">
                <h3 className="contact-form-title">Send Us a Message</h3>
                <p className="contact-form-subtitle">
                  Tell us about your project, and we'll get back to you with a customized strategy.
                </p>
                
                <form onSubmit={handleSubmit} className="contact-form">
                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="name" className="form-label">Full Name *</label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        className="form-input"
                        required
                        placeholder="John Doe"
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor="email" className="form-label">Email Address *</label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        className="form-input"
                        required
                        placeholder="john@example.com"
                      />
                    </div>
                  </div>
                  
                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="phone" className="form-label">Phone Number</label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className="form-input"
                        placeholder="+91 98765 43210"
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor="service" className="form-label">Service Interest</label>
                      <select
                        id="service"
                        name="service"
                        value={formData.service}
                        onChange={handleChange}
                        className="form-select"
                      >
                        <option value="">Select a Service</option>
                        <option value="website">Website Development</option>
                        <option value="social-media">Social Media Management</option>
                        <option value="seo">SEO Optimization</option>
                        <option value="marketing">Performance Marketing</option>
                        <option value="branding">Brand Strategy</option>
                        <option value="other">Other</option>
                      </select>
                    </div>
                  </div>
                  
                  <div className="form-group">
                    <label htmlFor="message" className="form-label">Project Details *</label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      className="form-textarea"
                      required
                      rows={5}
                      placeholder="Tell us about your project, goals, and timeline..."
                    />
                  </div>
                  
                  {submitStatus && (
                    <div className="form-message">
                      {submitStatus}
                    </div>
                  )}
                  
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="form-submit-btn"
                  >
                    {isSubmitting ? (
                      <span>Sending...</span>
                    ) : (
                      <span>
                        Send Message
                        <Send size={16} style={{ marginLeft: '8px' }} />
                      </span>
                    )}
                  </button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Social Media Section */}
        <div className="social-section animate-on-scroll animation-delay-3">
          <h3 className="social-title">Connect With Us</h3>
          <p className="social-subtitle">
            Follow our journey and stay updated with the latest digital trends and insights.
          </p>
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