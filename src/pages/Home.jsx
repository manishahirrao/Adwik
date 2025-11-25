import React, { useEffect, useState } from "react";
import { ExternalLink, Building, ShoppingBag, Home as HomeIcon, GraduationCap, Shirt, Instagram } from "lucide-react";
import { Card, CardContent } from "../components/ui/card";
import Header from "../components/Header";
import Hero from "../components/Hero";
import About from "../components/About";
import Services from "../components/Services";
import WhyChooseUs from "../components/WhyChooseUs";
import Contact from "../components/Contact";
import Footer from "../components/Footer";

const Portfolio = () => {
  const projects = [
    {
      id: 1,
      title: "Agrawal Builders",
      category: "Real Estate",
      description: "Premium residential construction company offering luxury apartments, triplex homes, and bungalows in Bhopal with world-class amenities.",
      image: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2Mzl8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBidWlsZGluZ3xlbnwwfHx8fDE3NjQwMDIwNDh8MA&ixlib=rb-4.1.0&q=85",
      url: "https://www.agrawalbuilders.com/",
      features: ["Website Development", "SEO Optimization", "Lead Generation"],
      icon: <Building size={20} />,
      stats: { year: "2024", type: "Real Estate", status: "Active" }
    },
    {
      id: 2,
      title: "Devalaya Builders",
      category: "Real Estate",
      description: "Leading construction and development company creating dream homes with international expertise and world-class construction materials.",
      image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2Mzl8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBob21lfGVufDB8fHx8MTc2NDAwMjA0OHww&ixlib=rb-4.1.0&q=85",
      url: "https://devalayabuilders.com/",
      features: ["Website Design", "Content Management", "Brand Strategy"],
      icon: <Building size={20} />,
      stats: { year: "2024", type: "Real Estate", status: "Active" }
    },
    {
      id: 3,
      title: "Parda Sansar",
      category: "E-commerce",
      description: "Online curtain and home decor store offering premium quality linen sheer and blackout texture products in various colors and patterns.",
      image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2Mzl8MHwxfHNlYXJjaHwzfHxjdXJ0YWlucyUyMHN0b3JlfGVufDB8fHx8MTc2NDAwMjA0OHww&ixlib=rb-4.1.0&q=85",
      url: "https://pardasansar.in/",
      features: ["E-commerce Setup", "Product Catalog", "Payment Integration"],
      icon: <ShoppingBag size={20} />,
      stats: { year: "2024", type: "E-commerce", status: "Active" }
    },
    {
      id: 4,
      title: "Casa Glide",
      category: "Real Estate Tech",
      description: "Innovative property search platform helping users find perfect homes, apartments, villas for sale or rent across India.",
      image: "https://images.unsplash.com/photo-1560518883-cea3d651b3ed?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2Mzl8MHwxfHNlYXJjaHwxfHxwcm9wZXJ0eSUyMHNlYXJjaHxlbnwwfHx8fDE3NjQwMDIwNDh8MA&ixlib=rb-4.1.0&q=85",
      url: "https://casa-glide.lovable.app",
      features: ["Web App Development", "Property Listings", "Search Functionality"],
      icon: <HomeIcon size={20} />,
      stats: { year: "2024", type: "PropTech", status: "Active" }
    },
    {
      id: 5,
      title: "Fashion Forever",
      category: "Fashion Retail",
      description: "Trendy fashion store in Bhopal offering stylish shirts, jeans, dresses & accessories with WhatsApp ordering and fast delivery.",
      image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2Mzl8MHwxfHNlYXJjaHw1fHxmYXNoaW9uJTIwc3RvcmV8ZW58MHx8fHwxNzY0MDAyMDQ4fDA&ixlib=rb-4.1.0&q=85",
      url: "https://fashionforever4u.com",
      features: ["E-commerce", "Social Media Marketing", "Brand Development"],
      icon: <Shirt size={20} />,
      stats: { year: "2024", type: "Fashion", status: "Active" }
    },
    {
      id: 6,
      title: "Pawan Sir Classes",
      category: "Education",
      description: "Educational platform providing quality teaching and learning resources for students with comprehensive study materials.",
      image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2Mzl8MHwxfHNlYXJjaHw3fHxlZHVjYXRpb24lMjBjbGFzc3Jvb218ZW58MHx8fHwxNzY0MDAyMDQ4fDA&ixlib=rb-4.1.0&q=85",
      url: "https://pawansirclasses.com",
      features: ["Website Development", "Content Management", "Student Portal"],
      icon: <GraduationCap size={20} />,
      stats: { year: "2024", type: "Education", status: "Active" }
    }
  ];

  return (
    <section id="portfolio" className="portfolio-section">
      <div className="container">
        <div className="portfolio-header">
          <h2 className="portfolio-title">OUR PORTFOLIO</h2>
          <div className="title-underline"></div>
          <p className="portfolio-subtitle">
            Discover our latest projects and see how we've helped businesses across various industries achieve their digital goals
          </p>
        </div>

        <div className="portfolio-grid">
          {projects.map((project, index) => (
            <Card key={project.id} className={`portfolio-card animate-on-scroll animation-delay-${index % 3}`}>
              <div className="portfolio-image-wrapper">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="portfolio-image"
                  loading="lazy"
                />
              </div>
              <CardContent className="portfolio-content">
                <div className="portfolio-category">
                  {project.icon}
                  <span style={{ marginLeft: '8px' }}>{project.category}</span>
                </div>
                <h3 className="portfolio-title">{project.title}</h3>
                <p className="portfolio-description">{project.description}</p>
                <div className="portfolio-features">
                  {project.features.map((feature, idx) => (
                    <span key={idx} className="portfolio-feature">
                      {feature}
                    </span>
                  ))}
                </div>
                <a 
                  href={project.url} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="portfolio-link"
                >
                  Visit Website
                  <ExternalLink size={16} />
                </a>
                <div className="portfolio-stats">
                  <div className="portfolio-stat">
                    <span className="portfolio-stat-value">{project.stats.year}</span>
                    <span className="portfolio-stat-label">Year</span>
                  </div>
                  <div className="portfolio-stat">
                    <span className="portfolio-stat-value">{project.stats.type}</span>
                    <span className="portfolio-stat-label">Type</span>
                  </div>
                  <div className="portfolio-stat">
                    <span className="portfolio-stat-value">{project.stats.status}</span>
                    <span className="portfolio-stat-label">Status</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

const SocialSuccess = () => {
  const instagramAccounts = [
    {
      id: 1,
      username: "clenfay",
      displayName: "Clen Fay",
      category: "Fashion & Lifestyle",
      url: "https://www.instagram.com/clenfay?igsh=MWpmd2NqYXZ3cnN3ag==",
      description: "Fashion and lifestyle brand showcasing trendy outfits and style inspiration.",
      services: ["Content Creation", "Brand Strategy", "Engagement"],
      stats: { followers: "12.5K", posts: "156", engagement: "4.2%" },
      avatar: "CF"
    },
    {
      id: 2,
      username: "arihantacademyofficial",
      displayName: "Arihant Academy",
      category: "Education",
      url: "https://www.instagram.com/arihantacademyofficial?igsh=Z3BoODEwdWE4eGd6",
      description: "Educational institute providing quality learning and student success stories.",
      services: ["Educational Content", "Student Engagement", "Brand Building"],
      stats: { followers: "8.3K", posts: "234", engagement: "6.8%" },
      avatar: "AA"
    },
    {
      id: 3,
      username: "bhashabharat_com",
      displayName: "Bhasha Bharat",
      category: "Language & Culture",
      url: "https://www.instagram.com/bhashabharat_com?igsh=Y2RxMWl4ZjN4cGt0",
      description: "Language learning platform promoting cultural exchange and education.",
      services: ["Content Strategy", "Community Building", "Educational Posts"],
      stats: { followers: "15.7K", posts: "189", engagement: "5.1%" },
      avatar: "BB"
    },
    {
      id: 4,
      username: "money_bindaas",
      displayName: "Money Bindass",
      category: "Finance & Investment",
      url: "https://www.instagram.com/money_bindaas?igsh=ejhwaHlmN2MyamI=",
      description: "Financial education and investment tips for young professionals.",
      services: ["Finance Content", "Infographics", "Educational Reels"],
      stats: { followers: "22.1K", posts: "312", engagement: "7.3%" },
      avatar: "MB"
    },
    {
      id: 5,
      username: "aims_dental_studio",
      displayName: "AIMS Dental Studio",
      category: "Healthcare",
      url: "https://www.instagram.com/aims_dental_studio?igsh=MTZ5cm1mNmtkbmYy",
      description: "Dental clinic showcasing patient care and dental health awareness.",
      services: ["Healthcare Content", "Patient Stories", "Professional Branding"],
      stats: { followers: "6.8K", posts: "98", engagement: "8.9%" },
      avatar: "AD"
    },
    {
      id: 6,
      username: "planurshoots",
      displayName: "Planur Shoots",
      category: "Photography",
      url: "https://www.instagram.com/planurshoots?igsh=Mm11ZnZ4eTBzM3Vj",
      description: "Professional photography service showcasing creative shoots and portfolios.",
      services: ["Visual Content", "Portfolio Display", "Client Showcases"],
      stats: { followers: "9.4K", posts: "267", engagement: "5.6%" },
      avatar: "PS"
    },
    {
      id: 7,
      username: "kocktailkraft",
      displayName: "Kocktail Kraft",
      category: "Food & Beverage",
      url: "https://www.instagram.com/kocktailkraft?igsh=a2Z2b2kyZnVqdHB1",
      description: "Cocktail and mixology brand featuring creative drink recipes and bar content.",
      services: ["Food Photography", "Recipe Content", "Brand Partnerships"],
      stats: { followers: "18.2K", posts: "445", engagement: "6.2%" },
      avatar: "KK"
    },
    {
      id: 8,
      username: "modernhearingcentre",
      displayName: "Modern Hearing Centre",
      category: "Healthcare",
      url: "https://www.instagram.com/modernhearingcentre?igsh=MTJobW1wNjk2OTVpcA==",
      description: "Hearing healthcare provider offering solutions and patient education.",
      services: ["Medical Content", "Patient Education", "Healthcare Marketing"],
      stats: { followers: "4.2K", posts: "76", engagement: "9.1%" },
      avatar: "MH"
    },
    {
      id: 9,
      username: "ayurherbcare",
      displayName: "Ayur Herb Care",
      category: "Wellness & Ayurveda",
      url: "https://www.instagram.com/ayurherbcare?igsh=MW1mMnQydndoNWJ4dQ==",
      description: "Ayurvedic and herbal wellness brand promoting natural health solutions.",
      services: ["Wellness Content", "Natural Products", "Educational Posts"],
      stats: { followers: "11.3K", posts: "198", engagement: "7.8%" },
      avatar: "AH"
    },
    {
      id: 10,
      username: "k.towels",
      displayName: "K Towels",
      category: "Home & Lifestyle",
      url: "https://www.instagram.com/k.towels?igsh=aTFlbmhkajBrNTJw",
      description: "Premium towel and home textiles brand showcasing quality products.",
      services: ["Product Photography", "Lifestyle Content", "E-commerce Support"],
      stats: { followers: "7.6K", posts: "134", engagement: "5.4%" },
      avatar: "KT"
    }
  ];

  return (
    <section id="social-success" className="social-success-section">
      <div className="container">
        <div className="social-success-header">
          <h2 className="social-success-title">INSTAGRAM SUCCESS STORIES</h2>
          <div className="title-underline"></div>
          <p className="social-success-subtitle">
            Discover how we've helped brands grow their Instagram presence with engaging content and strategic management
          </p>
        </div>

        <div className="instagram-grid">
          {instagramAccounts.map((account, index) => (
            <Card key={account.id} className={`instagram-card animate-on-scroll animation-delay-${index % 3}`}>
              <div className="instagram-header">
                <div className="instagram-avatar">
                  {account.avatar}
                </div>
                <div className="instagram-info">
                  <h3 className="instagram-username">@{account.username}</h3>
                  <p className="instagram-category">{account.category}</p>
                </div>
                <span className="instagram-badge">Managed</span>
              </div>
              <CardContent className="instagram-content">
                <div className="instagram-stats">
                  <div className="instagram-stat">
                    <span className="stat-number">{account.stats.followers}</span>
                    <span className="stat-label">Followers</span>
                  </div>
                  <div className="instagram-stat">
                    <span className="stat-number">{account.stats.posts}</span>
                    <span className="stat-label">Posts</span>
                  </div>
                  <div className="instagram-stat">
                    <span className="stat-number">{account.stats.engagement}</span>
                    <span className="stat-label">Engagement</span>
                  </div>
                </div>
                <p className="instagram-description">{account.description}</p>
                <div className="instagram-services">
                  {account.services.map((service, idx) => (
                    <span key={idx} className="instagram-service">
                      {service}
                    </span>
                  ))}
                </div>
                <a 
                  href={account.url} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="instagram-link"
                >
                  View Instagram
                  <Instagram size={16} />
                </a>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

const Home = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: '0px',
      threshold: 0.1
    };

    const observerCallback = (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    const animatedElements = document.querySelectorAll('.animate-on-scroll');
    animatedElements.forEach(el => observer.observe(el));

    return () => {
      animatedElements.forEach(el => observer.unobserve(el));
    };
  }, []);

  return (
    <div className="home-page">
      <Header scrolled={scrolled} />
      <Hero />
      <About />
      <Services />
      <Portfolio />
      <SocialSuccess />
      <WhyChooseUs />
      <Contact />
      <Footer />
    </div>
  );
};

export default Home;