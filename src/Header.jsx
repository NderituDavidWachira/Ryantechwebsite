// src/Header.jsx
import React, { useState, useEffect } from 'react';
import { NavLink, Link } from 'react-router-dom'; 
import { FaFacebookF, FaTwitter, FaYoutube, FaBars, FaTimes, FaChevronDown } from 'react-icons/fa';

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Add shadow on scroll
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Handle dropdown toggle for mobile
  const toggleDropdown = (e) => {
    if (window.innerWidth <= 768) {
      e.preventDefault(); // Prevent navigation on mobile click
      setDropdownOpen(!dropdownOpen);
    }
  };

  return (
    <header className={`header-container ${scrolled ? 'scrolled' : ''}`}>
      
      {/* Top Bar */}
      <div className="top-bar">
        <span>+254 720 475 664</span>
        <div className="social-icons">
          <FaFacebookF className="icon" />
          <FaTwitter className="icon" />
          <FaYoutube className="icon" />
        </div>
      </div>

      <nav className="main-nav">
        {/* LOGO */}
        <div className="logo">
          <Link to="/">
             <img src="/RYANTECH.png" alt="Ryantech limited" className="logo-img" />
          </Link>
        </div>

        <ul className={`nav-links ${mobileMenuOpen ? 'nav-active' : ''}`}>
          <li>
            <NavLink to="/" end className="nav-link" onClick={() => setMobileMenuOpen(false)}>
              Home
            </NavLink>
          </li>

          {/* DROPDOWN MENU */}
          <li 
            className="dropdown-container"
            onMouseEnter={() => window.innerWidth > 768 && setDropdownOpen(true)}
            onMouseLeave={() => window.innerWidth > 768 && setDropdownOpen(false)}
          >
            <div 
              className={`nav-link dropdown-trigger ${dropdownOpen ? 'active' : ''}`} 
              onClick={toggleDropdown}
            >
              Our Packages <FaChevronDown className="chevron" />
            </div>
            
            <ul className={`dropdown-menu ${dropdownOpen ? 'show' : ''}`}>
              <li>
                <NavLink to="/BiznaStarter" onClick={() => setMobileMenuOpen(false)}>Bizna Starter</NavLink>
              </li>
              <li>
                <NavLink to="/SmallBusiness" onClick={() => setMobileMenuOpen(false)}>Standard Biz</NavLink>
              </li>
              <li>
                <NavLink to="/Corporate" onClick={() => setMobileMenuOpen(false)}>Corporate Package</NavLink>
              </li>
              <li>
                <NavLink to="/Ecommerce" onClick={() => setMobileMenuOpen(false)}>E-Commerce</NavLink>
              </li>
               <li>
                <NavLink to="https://ryantech.co.ke/smart-mis-field-reporting/" onClick={() => setMobileMenuOpen(false)}> Custom Web Application and Product Development</NavLink>
              </li>
              <li>
  {/* We link to a Route, not the file directly, to keep the Header visible */}
  <NavLink to="/design-branding" onClick={() => setMobileMenuOpen(false)}>
    Creative Design & Branding
  </NavLink>
</li>       
            </ul>
          </li>

          <li>
            <NavLink to="/about" className="nav-link" onClick={() => setMobileMenuOpen(false)}>
              Why Us
            </NavLink>
          </li>
          
          <li>
            <NavLink to="/contact" className="nav-link" onClick={() => setMobileMenuOpen(false)}>
              Contact Us
            </NavLink>
          </li>
           <li>
            <a href="https://ryantech.co.ke/" target="_blank" rel="noreferrer" className="nav-link highlight-btn">
              Main Website
            </a>
          </li>
        </ul>

        {/* Menu Icon */}
        <div className="menu-icon" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <FaTimes /> : <FaBars />}
        </div>
      </nav>

      <style>{`
        :root {
            --bg-grey: #E6E6E6;  
            --brand-orange: #FCA311;
            --text-dark: #333333;
            --text-light: #666666;
        }

        .header-container { 
          position: fixed; top: 0; width: 100%; z-index: 1000; 
          background-color: var(--bg-grey); 
          transition: all 0.3s ease;
          border-bottom: 1px solid rgba(0,0,0,0.05);
        }

        .header-container.scrolled { box-shadow: 0 4px 15px rgba(0,0,0,0.1); }

        /* TOP BAR */
        .top-bar { 
          background: #d9d9d9; padding: 8px 5%; 
          display: flex; justify-content: flex-end; 
          color: #444; font-size: 0.8rem; gap: 20px; font-weight: 600;
        }
        .social-icons { display: flex; gap: 12px; }
        .icon:hover { color: var(--brand-orange); cursor: pointer; }
        
        /* MAIN NAV */
        .main-nav { 
          display: flex; justify-content: space-between; align-items: center; 
          padding: 5px 4%; height: 70px;
        }
        
        .logo-img { height: 55px; width: auto; transition: transform 0.3s ease; }
        .logo-img:hover { transform: scale(1.05); }

        .nav-links { display: flex; gap: 5px; list-style: none; align-items: center; } 

        /* LINK STYLES - REDUCED SIZE */
        .nav-link { 
          color: var(--text-dark); font-weight: 600; text-decoration: none; 
          font-size: 0.85rem; /* Reduced from 1rem */
          text-transform: uppercase; letter-spacing: 0.5px;
          padding: 8px 16px; border-radius: 4px; cursor: pointer;
          display: flex; align-items: center; gap: 5px;
          transition: 0.3s;
        }

        .nav-link:hover, .nav-link.active { 
          color: var(--brand-orange); 
          background: rgba(0,0,0,0.05);
        }

        .highlight-btn {
          border: 1px solid var(--brand-orange);
          color: var(--brand-orange);
          border-radius: 20px;
          padding: 6px 18px;
        }
        .highlight-btn:hover { background: var(--brand-orange); color: white; }

        /* DROPDOWN STYLES */
        .dropdown-container { position: relative; }
        .chevron { font-size: 0.7rem; transition: 0.3s; }
        .dropdown-trigger.active .chevron { transform: rotate(180deg); }

        .dropdown-menu {
          position: absolute; top: 100%; left: 0;
          background: white; width: 220px;
          list-style: none; padding: 10px 0;
          box-shadow: 0 5px 15px rgba(0,0,0,0.1);
          border-radius: 4px; border-top: 3px solid var(--brand-orange);
          opacity: 0; visibility: hidden; transform: translateY(10px);
          transition: all 0.3s ease;
        }

        .dropdown-menu.show { opacity: 1; visibility: visible; transform: translateY(0); }

        .dropdown-menu li a {
          display: block; padding: 10px 20px;
          color: #444; font-size: 0.85rem; text-decoration: none;
          border-bottom: 1px solid #eee; transition: 0.2s;
        }
        .dropdown-menu li:last-child a { border-bottom: none; }
        .dropdown-menu li a:hover { background: #f9f9f9; color: var(--brand-orange); padding-left: 25px; }

        /* MOBILE STYLES */
        .menu-icon { display: none; color: var(--text-dark); font-size: 1.5rem; cursor: pointer; }
        
        @media (max-width: 768px) {
          .nav-links { 
            position: absolute; top: 100%; right: 0; 
            background: white; width: 100%; 
            flex-direction: column; align-items: flex-start;
            padding: 20px; gap: 0;
            transform: translateX(100%); transition: 0.3s; 
            box-shadow: 0 10px 20px rgba(0,0,0,0.1);
          }
          .nav-links.nav-active { transform: translateX(0); }
          .nav-link { width: 100%; padding: 15px 0; border-bottom: 1px solid #eee; }
          .menu-icon { display: block; }
          
          /* Mobile Dropdown */
          .dropdown-menu {
            position: static; opacity: 1; visibility: visible; 
            transform: none; width: 100%; box-shadow: none;
            border-top: none; padding-left: 20px; background: #f5f5f5;
            display: none; /* Hidden by default */
          }
          .dropdown-menu.show { display: block; }
          .dropdown-menu li a { padding: 12px 0; font-size: 0.8rem; }
        }
      `}</style>
    </header>
  );
};
export default Header;