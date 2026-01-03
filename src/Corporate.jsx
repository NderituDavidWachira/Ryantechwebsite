import React from "react";
import { FaCheck } from "react-icons/fa";
import posterImage from "/Corporate.jpeg"; 


const CorporatePackage = () => {
  return (
    <>
      <style>{`
        /* ================= BASE ================= */
        .cp-container {
          font-family: 'Inter', sans-serif;
          background: #ffffff;
          color: #1a1a1a;
          line-height: 1.7;
        }

        /* ================= HERO ================= */
        .cp-hero {
          position: relative;
          height: 60vh;
          background:
            linear-gradient(rgba(0,0,0,0.65), rgba(0,0,0,0.65)),
            url("https://images.unsplash.com/photo-1523952578875-e6bb18b26645?auto=format&fit=crop&w=1950&q=80");
          background-size: cover;
          background-position: center;
          display: flex;
          align-items: center;
          justify-content: center;
          text-align: center;
          padding: 0 20px;
          color: #ffffff;
          overflow: hidden;
        }

        /* Fade effect below hero */
        .cp-hero::after {
          content: "";
          position: absolute;
          bottom: 0;
          left: 0;
          width: 100%;
          height: 180px;
          background: linear-gradient(
            to bottom,
            rgba(255,255,255,0) 0%,
            rgba(255,255,255,0.4) 35%,
            rgba(255,255,255,0.85) 70%,
            #ffffff 100%
          );
          pointer-events: none;
        }

        .cp-hero h1 {
          font-size: 3.4rem;
          font-weight: 800;
          z-index: 2;
        }

        /* ================= CONTENT ================= */
        .cp-content {
          max-width: 1200px;
          margin: 0 auto;
          padding: 80px 20px;
        }

        .cp-grid {
          display: grid;
          grid-template-columns: 1.2fr 0.8fr;
          gap: 60px;
          align-items: center;
        }

        /* ================= TEXT ================= */
        .cp-text h2 {
          font-size: 2.4rem;
          margin-bottom: 10px;
          color: #0b1c3d;
        }

        .cp-price {
          font-size: 1.4rem;
          font-weight: 700;
          color: #f4a300;
          margin-bottom: 25px;
        }

        .cp-best-for {
          font-size: 1.1rem;
          margin-bottom: 30px;
          color: #333;
        }

        .cp-best-for strong {
          color: #0b1c3d;
        }

        .cp-features {
          list-style: none;
          padding: 0;
          margin: 0;
        }

        .cp-features li {
          display: flex;
          align-items: flex-start;
          margin-bottom: 14px;
          font-size: 1.05rem;
          color: #222;
        }

        .cp-icon {
          color: #0b1c3d;
          margin-right: 14px;
          margin-top: 5px;
          flex-shrink: 0;
        }

        /* ================= POSTER ================= */
        .cp-poster {
          width: 100%;
          border-radius: 26px;
          box-shadow: 0 22px 50px rgba(0,0,0,0.18);
        }

        /* ================= RESPONSIVE ================= */
        @media (max-width: 900px) {
          .cp-grid {
            grid-template-columns: 1fr;
          }

          .cp-poster {
            max-width: 420px;
            margin: 0 auto;
          }

          .cp-hero h1 {
            font-size: 2.3rem;
          }
        }
      `}</style>

      <div className="cp-container">
        {/* HERO */}
        <section className="cp-hero">
          <h1>Corporate Package</h1>
        </section>

        {/* CONTENT */}
        <section className="cp-content">
          <div className="cp-grid">
            {/* LEFT SIDE */}
            <div className="cp-text">
              <h2>Corporate Package</h2>

              <p className="cp-best-for">
                <strong>BEST FOR:</strong> Medium to large businesses,
                associations, or online retailers needing advanced website,
                SEO, and chatbot features.
              </p>

              <ul className="cp-features">
                <li><FaCheck className="cp-icon" /> Simple, easy-to-use website</li>
                <li><FaCheck className="cp-icon" /> Fully customized website design</li>
                <li><FaCheck className="cp-icon" /> Mobile & tablet optimized</li>
                <li><FaCheck className="cp-icon" /> Dynamic & responsive website design</li>
                <li><FaCheck className="cp-icon" /> Advanced chatbot</li>
                <li><FaCheck className="cp-icon" /> Social media integration</li>
                <li><FaCheck className="cp-icon" /> CMS integration & knowledge base</li>
                <li><FaCheck className="cp-icon" /> Full SEO optimization & Google ranking feature</li>
                <li><FaCheck className="cp-icon" /> Google Analytics & Google Reviews integration</li>
                <li><FaCheck className="cp-icon" /> Unlimited revisions during development</li>
                <li><FaCheck className="cp-icon" /> 3 months free support</li>
                <li><FaCheck className="cp-icon" /> Unlimited corporate emails</li>
                <li><FaCheck className="cp-icon" /> Keyword search feature</li>
                <li><FaCheck className="cp-icon" /> MPESA integration</li>
                <li><FaCheck className="cp-icon" /> Free annual domain & hosting</li>
                <li><FaCheck className="cp-icon" /> SSL-secured website</li>
              </ul>
            </div>

            {/* RIGHT SIDE */}
            <div>
              <img
                src={posterImage}
                alt="Corporate Package Poster"
                className="cp-poster"
              />
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default CorporatePackage;
