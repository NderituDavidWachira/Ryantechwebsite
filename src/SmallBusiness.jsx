import React from "react";
import { FaCheck } from "react-icons/fa";
import posterImage from "/small.jpeg";

const SmallBusinessPackage = () => {
  return (
    <>
      <style>{`
        /* ================= BASE ================= */
        .sb-container {
          font-family: 'Inter', sans-serif;
          color: #1a1a1a;
          background: #ffffff;
          line-height: 1.7;
        }

        /* ================= HERO ================= */
        .sb-hero {
          position: relative;
          height: 60vh;
          background:
            linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)),
            url("https://images.unsplash.com/photo-1556761175-4b46a572b786?auto=format&fit=crop&w=1950&q=80");
          background-size: cover;
          background-position: center;
          display: flex;
          align-items: center;
          justify-content: center;
          text-align: center;
          color: #fff;
          padding: 0 20px;
          overflow: hidden;
        }

        /* Fade effect under hero */
        .sb-hero::after {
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

        .sb-hero h1 {
          font-size: 3.4rem;
          font-weight: 800;
          z-index: 2;
        }

        /* ================= CONTENT ================= */
        .sb-content {
          max-width: 1200px;
          margin: 0 auto;
          padding: 80px 20px;
        }

        .sb-grid {
          display: grid;
          grid-template-columns: 1.2fr 0.8fr;
          gap: 60px;
          align-items: center;
        }

        /* ================= TEXT ================= */
        .sb-text h2 {
          font-size: 2.4rem;
          margin-bottom: 20px;
          color: #0b1c3d;
        }

        .sb-text .best-for {
          font-size: 1.1rem;
          margin-bottom: 30px;
          color: #333;
        }

        .sb-text .best-for strong {
          color: #0b1c3d;
        }

        .sb-features {
          list-style: none;
          padding: 0;
          margin: 0;
        }

        .sb-features li {
          display: flex;
          align-items: flex-start;
          margin-bottom: 15px;
          font-size: 1.05rem;
          color: #222;
        }

        .sb-icon {
          color: #0b1c3d;
          margin-right: 14px;
          margin-top: 5px;
          flex-shrink: 0;
        }

        /* ================= POSTER ================= */
        .sb-poster {
          width: 100%;
          border-radius: 24px;
          box-shadow: 0 20px 45px rgba(0,0,0,0.15);
        }

        /* ================= RESPONSIVE ================= */
        @media (max-width: 900px) {
          .sb-grid {
            grid-template-columns: 1fr;
          }

          .sb-poster {
            max-width: 400px;
            margin: 0 auto;
          }

          .sb-hero h1 {
            font-size: 2.2rem;
          }
        }
      `}</style>

      <div className="sb-container">
        {/* HERO */}
        <section className="sb-hero">
          <h1>Small Business Package</h1>
        </section>

        {/* CONTENT */}
        <section className="sb-content">
          <div className="sb-grid">
            {/* LEFT: DETAILS */}
            <div className="sb-text">
              <h2>Small Business Package</h2>

              <p className="best-for">
                <strong>BEST FOR:</strong> Small or growing businesses needing a
                professional website with advanced tools, knowledge base, and
                chatbot integration.
              </p>

              <ul className="sb-features">
                <li><FaCheck className="sb-icon" /> All features in Bizna Starter Package</li>
                <li><FaCheck className="sb-icon" /> Basic chatbot</li>
                <li><FaCheck className="sb-icon" /> Social media integration</li>
                <li><FaCheck className="sb-icon" /> CMS integration</li>
                <li><FaCheck className="sb-icon" /> Knowledge base for FAQs & resources</li>
                <li><FaCheck className="sb-icon" /> Unlimited revisions during development</li>
                <li><FaCheck className="sb-icon" /> 6 months free support</li>
                <li><FaCheck className="sb-icon" /> Unlimited corporate emails</li>
                <li><FaCheck className="sb-icon" /> FREE domain & hosting</li>
                <li><FaCheck className="sb-icon" /> SSL-secured website</li>
              </ul>
            </div>

            {/* RIGHT: POSTER */}
            <div>
              <img
                src={posterImage}
                alt="Small Business Package Poster"
                className="sb-poster"
              />
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default SmallBusinessPackage;
