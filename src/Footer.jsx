import React from 'react';
import { Link } from 'react-router-dom'; // IMPORT THIS
import { 
  FaFacebookF, 
  FaLinkedinIn, 
  FaTiktok, 
  FaInstagram, 
  FaMapMarkerAlt, 
  FaPhoneAlt, 
  FaEnvelope, 
  FaExternalLinkAlt 
} from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="footer-section">
      <div className="footer-container">
        
        {/* COLUMN 1: ABOUT & SOCIALS */}
        <div className="footer-col about-col">
          <h3>Ryantech Solutions Ltd.</h3>
          <p className="footer-desc">
            We create professional digital solutions designed to help your business grow. 
            From simple landing pages to fully-featured e-commerce stores, our websites 
            are easy-to-use, secure, and tailored to meet your needs.
          </p>
          
          <div className="footer-socials">
            <a href="https://facebook.com" className="social-icon" aria-label="Facebook"><FaFacebookF /></a>
            <a href="https://linkedin.com" className="social-icon" aria-label="LinkedIn"><FaLinkedinIn /></a>
            <a href="https://tiktok.com" className="social-icon" aria-label="TikTok"><FaTiktok /></a>
            <a href="https://instagram.com" className="social-icon" aria-label="Instagram"><FaInstagram /></a>
          </div>
        </div>

        {/* COLUMN 2: QUICK LINKS & BUTTON */}
        <div className="footer-col links-col">
          <h3>Quick Links</h3>
          <ul className="footer-links">
            {/* CHANGED FROM <a href> TO <Link to> */}
            <li><Link to="/">Home</Link></li>
            <li><Link to="/services">Services</Link></li>
            <li><Link to="/contact">Contact Us</Link></li>
          </ul>
          
          {/* Ryantech Website Button */}
          <a href="https://ryantech.co.ke" target="_blank" rel="noreferrer" className="ryantech-main-btn">
            Ryantech Website <FaExternalLinkAlt style={{fontSize: '0.8rem'}}/>
          </a>
        </div>

        {/* COLUMN 3: OFFICE LOCATION */}
        <div className="footer-col contact-col">
          <h3>Office Location</h3>
          <div className="contact-details">
            <h4 className="company-name">Ryantech Solutions Ltd.</h4>
            
            <div className="contact-row">
              <FaMapMarkerAlt className="c-icon" /> 
              <span>
                Office: Ground Flr. Luther Plaza,<br />
                Nyerere Road, Nairobi, Kenya.
              </span>
            </div>
            
            <div className="contact-row">
              <FaPhoneAlt className="c-icon" /> 
              <span>WhatsApp/Call: +254 720 475 664</span>
            </div>
            
            <div className="contact-row">
              <FaEnvelope className="c-icon" /> 
              <span>Email: info@ryantech.co.ke</span>
            </div>
          </div>
        </div>

        {/* COLUMN 4: MAP */}
        <div className="footer-col map-col">
          <div className="map-wrapper">
            <iframe 
              title="Ryantech Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3988.819917806043!2d36.81631131475391!3d-1.2849509990628367!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x182f10d22f28f0c1%3A0x2b8e3858d423f4a2!2sLuther%20Plaza!5e0!3m2!1sen!2ske!4v1625561234567!5m2!1sen!2ske" 
              width="100%" 
              height="200" 
              style={{border:0}} 
              allowFullScreen="" 
              loading="lazy"
            ></iframe>
          </div>
        </div>

      </div>

      {/* FOOTER BOTTOM */}
      <div className="footer-bottom">
        <p>Copyright © 2012-2026 Ryantech Solutions Ltd. All rights reserved.</p>
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;600;700&display=swap');

        :root {
          --brand-orange: #FCA311;
          --brand-dark-blue: #0f172a;
          --text-grey: #cbd5e1;
        }

        .footer-section {
          background: linear-gradient(135deg, #1e293b 0%, #0f172a 100%);
          color: white;
          padding: 80px 5% 0;
          font-family: 'Inter', sans-serif;
          position: relative;
          overflow: hidden;
          border-top: 5px solid var(--brand-orange);
        }

        .footer-container {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 40px;
          max-width: 1300px;
          margin: 0 auto 60px;
        }

        /* HEADINGS */
        .footer-col h3 {
          font-size: 1.2rem;
          text-transform: uppercase;
          letter-spacing: 1px;
          margin-bottom: 25px;
          color: white;
          border-left: 3px solid var(--brand-orange);
          padding-left: 15px;
          font-weight: 700;
        }

        /* COLUMN 1: ABOUT */
        .footer-desc {
          color: var(--text-grey);
          line-height: 1.6;
          font-size: 0.95rem;
          margin-bottom: 25px;
        }

        .footer-socials {
          display: flex;
          gap: 12px;
        }

        .social-icon {
          width: 35px;
          height: 35px;
          border-radius: 50%;
          background: rgba(255,255,255,0.1);
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-size: 1rem;
          transition: 0.3s;
          text-decoration: none;
        }

        .social-icon:hover {
          background: var(--brand-orange);
          color: #000;
          transform: translateY(-3px);
        }

        /* COLUMN 2: LINKS */
        .footer-links {
          list-style: none;
          padding: 0;
          margin-bottom: 25px;
        }
        
        .footer-links li {
          margin-bottom: 12px;
        }

        /* NOTE: The 'a' selector here works for 'Link' components too */
        .footer-links a {
          color: var(--text-grey);
          text-decoration: none;
          transition: 0.3s;
          display: inline-block;
        }

        .footer-links a:hover {
          color: var(--brand-orange);
          padding-left: 5px;
        }

        /* MAIN BUTTON STYLE */
        .ryantech-main-btn {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: var(--brand-orange);
          color: #000;
          padding: 12px 24px;
          font-weight: 700;
          text-decoration: none;
          border-radius: 4px;
          transition: 0.3s;
          box-shadow: 0 4px 10px rgba(252, 163, 17, 0.3);
          font-size: 0.9rem;
          text-transform: uppercase;
        }
        
        .ryantech-main-btn:hover {
          background: #fff;
          transform: translateY(-2px);
        }

        /* COLUMN 3: CONTACT */
        .company-name {
          color: white;
          margin-bottom: 15px;
          font-size: 1rem;
        }

        .contact-row {
          display: flex;
          gap: 12px;
          margin-bottom: 15px;
          color: var(--text-grey);
          font-size: 0.95rem;
          line-height: 1.5;
        }

        .c-icon {
          color: var(--brand-orange);
          font-size: 1.1rem;
          margin-top: 3px;
          flex-shrink: 0;
        }

        /* COLUMN 4: MAP */
        .map-wrapper {
          border-radius: 8px;
          overflow: hidden;
          border: 2px solid rgba(255,255,255,0.1);
          box-shadow: 0 10px 20px rgba(0,0,0,0.3);
        }

        /* FOOTER BOTTOM */
        .footer-bottom {
          border-top: 1px solid rgba(255,255,255,0.1);
          padding: 25px 0;
          text-align: center;
          color: #64748b;
          font-size: 0.9rem;
          background: rgba(0,0,0,0.2);
          margin: 0 -5%;
          width: 110%;
        }

        @media (max-width: 768px) {
          .footer-container {
            grid-template-columns: 1fr;
            gap: 40px;
          }
          .footer-section { padding-top: 50px; }
        }
      `}</style>
    </footer>
  );
};

export default Footer;