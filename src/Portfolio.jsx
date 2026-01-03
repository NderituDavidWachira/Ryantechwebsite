// src/Portfolio.jsx
import React, { useState } from 'react';
import { FaExternalLinkAlt, FaGithub } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';

const Portfolio = () => {
  const [filter, setFilter] = useState('All');
  const navigate = useNavigate();

  // Categories for the filter tabs
  const categories = ["All", "Websites", "E-Commerce", "Mobile Apps", "Branding"];

  // Project Data - Top 3 are your real projects with local images
  const projects = [
    // 1. BIJON BRAND AFRICA (Category changed to Websites)
    {
      id: 1,
      title: "Bijon Brand Africa",
      category: "Websites", 
      image: "/bijon.png",
      desc: "A quality center for creative designs, apparel, uniforms, signage, and fabrication. Delivering excellence in corporate identity.",
      link: "http://branding.bijonbrandafrica.com"
    },
    // 2. NG-ARMIS
    {
      id: 2,
      title: "NG-ARMIS",
      category: "Websites",
      image: "/Armis.png",
      desc: "National Government Administration Officers System. A secure platform developed for the Ministry of Interior and National Administration.",
      link: "https://armis.co.ke"
    },
    // 3. BUNIFU BRANDING (Category changed to Websites)
    {
      id: 3,
      title: "Bunifu Branding",
      category: "Websites",  
      image: "/bunifu.png",
      desc: "Value Added Branding agency specializing in Design, Print, and Corporate Branding. A comprehensive marketing agency solution.",
      link: "https://bunifubranding.co.ke" 
    },
    // --- REST OF THE DUMMY PROJECTS FOLLOW BELOW ---
    {
      id: 4,
      title: "Urban Kicks Kenya",
      category: "E-Commerce",
      image: "https://images.unsplash.com/photo-1556742049-0cfed4f7a07d?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      desc: "A modern sneaker store with M-Pesa integration, cart management, and inventory tracking for a local Nairobi business.",
    },
    {
      id: 5,
      title: "HealthTrack App",
      category: "Mobile Apps",
      image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      desc: "An iOS and Android app for tracking fitness goals, diet plans, and connecting with local personal trainers.",
    },
    {
      id: 6,
      title: "FinTech Dashboard",
      category: "Websites",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      desc: "A corporate financial dashboard for a fintech startup, visualizing real-time data and stock market trends.",
    },
    {
      id: 7,
      title: "Luxe Interiors",
      category: "Branding",
      image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      desc: "Complete digital rebranding and portfolio website for a high-end interior design firm in Westlands.",
    },
    {
      id: 8,
      title: "AgroConnect",
      category: "Mobile Apps",
      image: "https://images.unsplash.com/photo-1530836369250-ef72a3f5cda8?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      desc: "Connecting farmers directly to buyers. A marketplace app designed to reduce food waste and increase farmer profits.",
    }
  ];

  // Filter Logic
  const filteredProjects = filter === 'All' 
    ? projects 
    : projects.filter(project => project.category === filter);

  return (
    <div className="portfolio-wrapper">
      
      {/* 1. HEADER SECTION */}
      <div className="portfolio-header">
        <div className="header-content">
          <h1>Our <span className="highlight">Work</span></h1>
          <p>Explore some of the digital experiences we've crafted for our clients.</p>
        </div>
      </div>

      {/* 2. FILTER TABS */}
      <div className="filter-container">
        {categories.map((cat) => (
          <button 
            key={cat} 
            className={`filter-btn ${filter === cat ? 'active' : ''}`}
            onClick={() => setFilter(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* 3. PROJECT GRID */}
      <div className="projects-grid">
        {filteredProjects.map((project) => (
          <div key={project.id} className="project-card">
            <div className="image-container">
              {/* Ensure image fits nicely */}
              <img src={project.image} alt={project.title} />
              <div className="overlay">
                <button className="view-btn">View Details</button>
              </div>
            </div>
            <div className="card-content">
              <span className="category-tag">{project.category}</span>
              <h3>{project.title}</h3>
              <p>{project.desc}</p>
              <div className="card-links">
                {/* Use real links if available, otherwise # */}
                <a href={project.link || "#"} className="link-icon" target="_blank" rel="noopener noreferrer">
                    <FaExternalLinkAlt /> Live Demo
                </a>
                <a href="#" className="link-icon"><FaGithub /> Code</a>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* 4. CTA FOOTER */}
      <div className="cta-banner">
        <h2>Have a project in mind?</h2>
        <button className="cta-btn primary" onClick={() => navigate('/contact')}>Let's Talk</button>
      </div>

      <style>{`
        .portfolio-wrapper {
          background: #0d0d0d;
          min-height: 100vh;
          color: white;
          padding-bottom: 80px;
        }

        /* HEADER */
        .portfolio-header {
          padding-top: 130px;    
          padding-bottom: 30px;
          text-align: center;
          background: #121212;
          border-bottom: 1px solid #222;
        }
        .portfolio-header h1 { font-size: 3rem; font-weight: 800; margin-bottom: 5px; } 
        .highlight { color: var(--brand-orange, #FCA311); }
        .portfolio-header p { color: #aaa; font-size: 1rem; margin-top: 0; }

        /* FILTER BUTTONS */
        .filter-container {
          display: flex;
          justify-content: center;
          flex-wrap: wrap;
          gap: 15px;
          margin: 40px 0;
          padding: 0 20px;
        }
        .filter-btn {
          background: transparent;
          border: 1px solid #333;
          color: #aaa;
          padding: 8px 24px;
          border-radius: 30px;
          cursor: pointer;
          transition: 0.3s;
          font-size: 0.95rem;
        }
        .filter-btn:hover { border-color: var(--brand-orange, #FCA311); color: white; }
        .filter-btn.active { 
            background: var(--brand-orange, #FCA311); 
            color: black; 
            border-color: var(--brand-orange, #FCA311); 
            font-weight: 600; 
        }

        /* GRID */
        .projects-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
          gap: 40px;
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 5%;
        }

        /* CARD STYLES */
        .project-card {
          background: #1a1a1a;
          border-radius: 12px;
          overflow: hidden;
          transition: transform 0.3s;
          border: 1px solid #222;
          display: flex;
          flex-direction: column;
        }
        .project-card:hover { transform: translateY(-10px); }

        .image-container {
          height: 220px;
          width: 100%;
          position: relative;
          overflow: hidden;
        }
        .image-container img {
          width: 100%; height: 100%; object-fit: cover;
          object-position: top center; /* Ensures top of website screenshot is visible */
          transition: 0.5s;
        }
        .project-card:hover .image-container img { transform: scale(1.1); }
        
        .overlay {
          position: absolute; top: 0; left: 0; right: 0; bottom: 0;
          background: rgba(0,0,0,0.7);
          display: flex; align-items: center; justify-content: center;
          opacity: 0; transition: 0.3s;
        }
        .project-card:hover .overlay { opacity: 1; }
        
        .view-btn {
          padding: 10px 25px;
          background: var(--brand-orange, #FCA311); color: black;
          border: none; border-radius: 20px;
          font-weight: 600; cursor: pointer;
        }

        .card-content { padding: 25px; flex-grow: 1; display: flex; flex-direction: column; }
        
        .category-tag {
          font-size: 0.75rem; text-transform: uppercase;
          color: var(--brand-orange, #FCA311); letter-spacing: 1px;
          font-weight: 700;
        }
        .card-content h3 { font-size: 1.4rem; margin: 10px 0; color: white; }
        .card-content p { color: #bbb; font-size: 0.95rem; line-height: 1.6; margin-bottom: 20px; flex-grow: 1; }

        .card-links { display: flex; gap: 20px; border-top: 1px solid #333; padding-top: 15px; }
        .link-icon {
          display: flex; align-items: center; gap: 8px;
          color: #888; text-decoration: none; font-size: 0.9rem; transition: 0.3s;
        }
        .link-icon:hover { color: var(--brand-orange, #FCA311); }

        /* CTA BANNER */
        .cta-banner {
          text-align: center; margin-top: 80px; padding: 40px;
          background: #111; border-top: 1px solid #222;
        }
        .cta-banner h2 { font-size: 2rem; margin-bottom: 20px; color: white; }
        .cta-btn.primary {
          padding: 12px 35px; background: var(--brand-orange, #FCA311);
          color: black; border: none; border-radius: 30px;
          font-weight: 700; cursor: pointer; transition: 0.3s;
        }
        .cta-btn.primary:hover { transform: scale(1.05); background: white; }

        @media (max-width: 768px) {
          .portfolio-header h1 { font-size: 2.5rem; }
          .projects-grid { grid-template-columns: 1fr; }
        }
      `}</style>
    </div>
  );
};

export default Portfolio;