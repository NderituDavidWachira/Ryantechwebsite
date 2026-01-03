import React, { useState } from "react";
import { 
  FaLightbulb, 
  FaCogs, 
  FaRocket, 
  FaUserTie, 
  FaSyncAlt, 
  FaLifeRing, 
  FaDollarSign, 
  FaHeadset, 
  FaClipboardList, 
  FaAward, 
  FaArrowRight,
  FaExternalLinkAlt, 
  FaGithub
} from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const About = () => {
  const navigate = useNavigate();
  const [filter, setFilter] = useState('All');

  // --- DATA: PILLARS ---
  const pillars = [
    {
      id: 1,
      icon: <FaLightbulb />,
      title: "Innovate",
      tagline: "Thinking beyond the ordinary.",
      description: `Innovation is at the heart of Ryantech Solutions. We design modern digital experiences that help brands stand out, adapt faster, and stay ahead.`
    },
    {
      id: 2,
      icon: <FaCogs />,
      title: "Automate",
      tagline: "Technology working for you.",
      description: `We automate business processes to reduce manual work, improve efficiency, and eliminate costly errors. Save time, cut costs, and scale effortlessly.`
    },
    {
      id: 3,
      icon: <FaRocket />,
      title: "Transform",
      tagline: "Turning ideas into impact.",
      description: `Digital transformation is not just about tools — it’s about results. We align technology with your business goals to create measurable growth.`
    }
  ];

  // --- DATA: WHY CHOOSE US ---
  const whyChooseGrid = [
    {
      icon: <FaUserTie />,
      title: "Brilliant team",
      text: "We offer personalized features to match your unique business needs with a team of top-tier developers."
    },
    {
      icon: <FaSyncAlt />,
      title: "Rich experience",
      text: "We focus on building websites that generate leads, sales, and business growth based on years of market experience."
    },
    {
      icon: <FaLifeRing />,
      title: "24/7 online support",
      text: "We provide ongoing support to ensure your website runs smoothly at all times."
    },
    {
      icon: <FaDollarSign />,
      title: "Affordable prices",
      text: "Quality web solutions at competitive prices—get the best value for your investment."
    }
  ];

  // --- DATA: PORTFOLIO ---
  const categories = ["All", "Websites", "E-Commerce", "Mobile Apps", "Branding"];
  
  const projects = [
    {
      id: 1,
      title: "Bijon Brand Africa",
      category: "Websites", 
      image: "/bijon.png", // Ensure this image exists in public folder
      desc: "A quality center for creative designs, apparel, uniforms, signage, and fabrication.",
      link: "http://branding.bijonbrandafrica.com"
    },
    {
      id: 2,
      title: "NG-ARMIS",
      category: "Websites",
      image: "/Armis.png", // Ensure this image exists
      desc: "National Government Administration Officers System. Developed for the Ministry of Interior.",
      link: "https://armis.co.ke"
    },
    {
      id: 3,
      title: "Bunifu Branding",
      category: "Websites",  
      image: "/bunifu.png", // Ensure this image exists
      desc: "Value Added Branding agency specializing in Design, Print, and Corporate Branding.",
      link: "https://bunifubranding.co.ke" 
    },
    {
      id: 4,
      title: "Urban Kicks",
      category: "E-Commerce",
      image: "https://images.unsplash.com/photo-1556742049-0cfed4f7a07d?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      desc: "Modern sneaker store with M-Pesa integration and inventory tracking.",
      link: "#"
    },
    {
      id: 5,
      title: "HealthTrack",
      category: "Mobile Apps",
      image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      desc: "iOS and Android app for tracking fitness goals and diet plans.",
      link: "#"
    },
    {
      id: 6,
      title: "Luxe Interiors",
      category: "Branding",
      image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      desc: "Digital rebranding and portfolio website for a high-end interior design firm.",
      link: "#"
    }
  ];

  const filteredProjects = filter === 'All' 
    ? projects 
    : projects.filter(project => project.category === filter);

  // --- DATA: FEATURES STRIP ---
  const featuresStrip = [
    { icon: <FaRocket />, label: "Innovative approach" },
    { icon: <FaUserTie />, label: "Top specialists" },
    { icon: <FaClipboardList />, label: "Perfect timing" },
    { icon: <FaHeadset />, label: "24/7 Support" },
    { icon: <FaDollarSign />, label: "Fair prices" },
    { icon: <FaAward />, label: "Guarantee" }
  ];

  return (
    <div className="about-wrapper">
      
      {/* --- HERO SECTION --- */}
      <header className="abt-hero">
        <div className="abt-overlay"></div>
        <div className="abt-hero-content">
          <span className="abt-subtitle">Ryantech Solutions</span>
          <h1>Innovate. Automate. Transform.</h1>
          <p>We don't just write code; we build the digital engines that power the future of your business.</p>
        </div>
      </header>

      {/* --- SECTION 1: THE PILLARS --- */}
      <section className="abt-pillars">
        <div className="abt-container">
          <div className="section-header">
            <h2>Why Choose Ryantech</h2>
            <div className="line-center"></div>
            <p>We combine technical expertise with business strategy.</p>
          </div>
          
          <div className="why-grid-container">
            {whyChooseGrid.map((item, index) => (
              <div key={index} className="why-grid-item">
                <div className="why-icon-box">{item.icon}</div>
                <div className="why-text-box">
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="abt-portfolio">
        <div className="abt-container">
          
          <div className="section-header">
            <h2>Our Featured Work</h2>
            <div className="line-center"></div>
            <p>Explore some of the digital experiences we've crafted.</p>
          </div>

          {/* Filters */}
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

          {/* Project Grid */}
          <div className="projects-grid">
            {filteredProjects.map((project) => (
              <div key={project.id} className="project-card">
                <div className="image-container">
                  <img src={project.image} alt={project.title} />
                  <div className="overlay">
                    <a href={project.link} target="_blank" rel="noopener noreferrer" className="view-btn">
                       View Project
                    </a>
                  </div>
                </div>
                <div className="card-content">
                  <span className="category-tag">{project.category}</span>
                  <h3>{project.title}</h3>
                  <p>{project.desc}</p>
                  <div className="card-links">
                    <a href={project.link} target="_blank" rel="noopener noreferrer" className="link-icon">
                        <FaExternalLinkAlt /> Live Demo
                    </a>
                    <span className="link-icon disabled"><FaGithub /> Private Code</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* --- SECTION 4: FEATURES STRIP --- */}
      <section className="abt-features-strip">
        <div className="abt-container">
          <div className="features-flex">
            {featuresStrip.map((feature, index) => (
              <div key={index} className="feature-item">
                <div className="feature-icon">{feature.icon}</div>
                <span>{feature.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- CTA SECTION --- */}
      <section className="abt-cta">
        <div className="abt-container">
          <div className="cta-box">
            <h2>Ready to Transform Your Business?</h2>
            <p>Join the hundreds of businesses growing with Ryantech Solutions.</p>
            <button onClick={() => navigate("/contact")} className="btn-glow">
              Get Started <FaArrowRight />
            </button>
          </div>
        </div>
      </section>

      {/* --- INTERNAL CSS --- */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;600;700;800&display=swap');

        :root {
          --primary: #fca311;
          --bg-dark: #0f172a;
          --bg-card: #1e293b;
          --bg-card-hover: #26334a;
          --text-light: #f8fafc;
          --text-gray: #94a3b8;
          --border-color: rgba(255,255,255,0.08);
        }

        .about-wrapper {
          font-family: 'Inter', sans-serif;
          background-color: var(--bg-dark);
          color: var(--text-light);
          overflow-x: hidden;
        }

        .abt-container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 20px;
        }

        /* --- SHARED HEADERS --- */
        .section-header {
          text-align: center;
          margin-bottom: 50px;
        }
        .section-header h2 {
          font-size: 2.2rem;
          font-weight: 700;
          color: #fff;
          margin-bottom: 10px;
        }
        .line-center {
          width: 60px;
          height: 4px;
          background: var(--primary);
          margin: 0 auto 20px;
          border-radius: 2px;
        }
        .section-header p {
          color: var(--text-gray);
          font-size: 1.1rem;
        }

        /* --- HERO --- */
        .abt-hero {
          position: relative;
          height: 55vh;
          display: flex;
          align-items: center;
          justify-content: center;
          text-align: center;
          background: url('https://images.unsplash.com/photo-1519389950473-47ba0277781c?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80') no-repeat center center/cover;
        }
        .abt-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(to bottom, rgba(15, 23, 42, 0.65), var(--bg-dark));
        }
        .abt-hero-content {
          position: relative;
          z-index: 2;
          margin-top: 80px;
          padding: 20px;
          animation: fadeUp 1s ease-out;
        }
        .abt-subtitle {
          color: var(--primary);
          font-weight: 700;
          letter-spacing: 2px;
          text-transform: uppercase;
          font-size: 0.9rem;
          display: block;
          margin-bottom: 15px;
        }
        .abt-hero h1 {
          font-size: 3.5rem;
          font-weight: 800;
          margin-bottom: 20px;
          color: #fff;
          line-height: 1.1;
        }
        .abt-hero p {
          font-size: 1.2rem;
          color: var(--text-gray);
          max-width: 650px;
          margin: 0 auto;
        }

        /* --- PILLARS --- */
        .abt-pillars {
          padding: 80px 0;
          background: var(--bg-dark);
        }
        .pillars-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 30px;
        }
        .pillar-card {
          background: var(--bg-card);
          padding: 40px 30px;
          border-radius: 12px;
          border: 1px solid var(--border-color);
          text-align: center;
          transition: 0.3s ease;
        }
        .pillar-card:hover {
          transform: translateY(-5px);
          border-color: var(--primary);
        }
        .pillar-icon-wrapper {
          font-size: 2.5rem;
          color: var(--primary);
          margin-bottom: 20px;
        }
        .pillar-card h3 {
          font-size: 1.5rem;
          margin-bottom: 5px;
          color: #fff;
        }
        .pillar-tag {
          font-size: 0.85rem;
          color: var(--primary);
          text-transform: uppercase;
          letter-spacing: 1px;
          display: block;
          margin-bottom: 15px;
        }
        .pillar-card p { color: var(--text-gray); line-height: 1.6; }

        /* --- WHY CHOOSE US --- */
        .abt-why-grid-section {
          padding: 80px 0;
          background: #162032; 
        }
        .why-grid-container {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 50px;
        }
        .why-grid-item {
          display: flex;
          align-items: flex-start;
          gap: 20px;
        }
        .why-icon-box {
          font-size: 2.5rem;
          color: var(--primary);
          min-width: 50px;
        }
        .why-text-box h3 {
          font-size: 1.4rem;
          margin-bottom: 10px;
          color: #fff;
        }
        .why-text-box p { color: var(--text-gray); font-size: 1rem; line-height: 1.6; }

        /* --- PORTFOLIO SECTION --- */
        .abt-portfolio {
          padding: 80px 0;
          background: var(--bg-dark);
          border-top: 1px solid var(--border-color);
        }
        
        .filter-container {
          display: flex;
          justify-content: center;
          flex-wrap: wrap;
          gap: 15px;
          margin-bottom: 40px;
        }
        .filter-btn {
          background: transparent;
          border: 1px solid #334155;
          color: var(--text-gray);
          padding: 8px 24px;
          border-radius: 30px;
          cursor: pointer;
          transition: 0.3s;
          font-size: 0.95rem;
        }
        .filter-btn:hover { border-color: var(--primary); color: #fff; }
        .filter-btn.active { 
            background: var(--primary); 
            color: #000; 
            border-color: var(--primary); 
            font-weight: 600; 
        }

        .projects-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
          gap: 30px;
        }

        .project-card {
          background: var(--bg-card);
          border-radius: 12px;
          overflow: hidden;
          transition: transform 0.3s, border-color 0.3s;
          border: 1px solid var(--border-color);
          display: flex;
          flex-direction: column;
        }
        .project-card:hover { 
          transform: translateY(-8px); 
          border-color: var(--primary);
        }

        .image-container {
          height: 200px;
          width: 100%;
          position: relative;
          overflow: hidden;
        }
        .image-container img {
          width: 100%; height: 100%; object-fit: cover;
          object-position: top center;
          transition: 0.5s;
        }
        .project-card:hover .image-container img { transform: scale(1.1); }
        
        .overlay {
          position: absolute; top: 0; left: 0; right: 0; bottom: 0;
          background: rgba(15, 23, 42, 0.8);
          display: flex; align-items: center; justify-content: center;
          opacity: 0; transition: 0.3s;
        }
        .project-card:hover .overlay { opacity: 1; }
        
        .view-btn {
          padding: 10px 25px;
          background: var(--primary); color: black;
          border: none; border-radius: 20px;
          font-weight: 600; cursor: pointer;
          text-decoration: none;
        }

        .card-content { padding: 25px; flex-grow: 1; display: flex; flex-direction: column; }
        
        .category-tag {
          font-size: 0.75rem; text-transform: uppercase;
          color: var(--primary); letter-spacing: 1px;
          font-weight: 700;
        }
        .card-content h3 { font-size: 1.3rem; margin: 10px 0; color: #fff; }
        .card-content p { color: var(--text-gray); font-size: 0.95rem; line-height: 1.6; margin-bottom: 20px; flex-grow: 1; }

        .card-links { display: flex; gap: 20px; border-top: 1px solid rgba(255,255,255,0.1); padding-top: 15px; }
        .link-icon {
          display: flex; align-items: center; gap: 8px;
          color: var(--text-gray); text-decoration: none; font-size: 0.85rem; transition: 0.3s;
        }
        .link-icon:hover { color: var(--primary); }
        .link-icon.disabled { opacity: 0.5; cursor: not-allowed; }

        /* --- FEATURES STRIP --- */
        .abt-features-strip {
          padding: 60px 0;
          background: #fff;
          color: #1e293b;
        }
        .features-flex {
          display: flex;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 30px;
          text-align: center;
        }
        .feature-item {
          flex: 1;
          min-width: 140px;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 15px;
        }
        .feature-icon {
          font-size: 2rem;
          color: #1e293b;
        }
        .feature-item span {
          font-size: 0.95rem;
          font-weight: 600;
          color: #334155;
        }

        /* --- CTA --- */
        .abt-cta {
          padding: 80px 0;
          text-align: center;
          background: linear-gradient(to top, #0f172a, #1e293b);
        }
        .cta-box h2 {
          font-size: 2rem;
          margin-bottom: 15px;
          color: #fff;
        }
        .btn-glow {
          margin-top: 30px;
          background: var(--primary);
          color: #000;
          border: none;
          padding: 15px 40px;
          font-size: 1rem;
          font-weight: 700;
          border-radius: 50px;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          gap: 10px;
          transition: 0.3s;
        }
        .btn-glow:hover {
          background: #fff;
          transform: scale(1.05);
        }

        /* --- RESPONSIVE --- */
        @media (max-width: 900px) {
           .abt-hero h1 { font-size: 2.5rem; }
           .why-grid-container { grid-template-columns: 1fr; gap: 40px; }
           .features-flex { justify-content: center; }
           .feature-item { min-width: 45%; }
        }
        @media (max-width: 500px) {
           .projects-grid { grid-template-columns: 1fr; }
        }

        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
};

export default About;