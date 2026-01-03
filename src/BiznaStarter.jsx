import React from "react";
import { FaCheck } from "react-icons/fa";
import posterImage from "/Bizna.jpeg";

const BiznaStarter = () => {
  return (
    <>
      <style>{`
        /* ================= BASE ================= */
        .bizna-container {
          font-family: 'Inter', sans-serif;
          color: #1a1a1a;
          background: #ffffff;
          line-height: 1.7;
        }

        /* ================= HERO ================= */
        .bizna-hero {
          position: relative;
          height: 60vh;
          background:
            linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)),
            url("https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1950&q=80");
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
        .bizna-hero::after {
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

        .bizna-hero h1 {
          font-size: 3.4rem;
          font-weight: 800;
          z-index: 2;
        }

        /* ================= CONTENT ================= */
        .bizna-content {
          max-width: 1200px;
          margin: 0 auto;
          padding: 80px 20px;
        }

        .bizna-grid {
          display: grid;
          grid-template-columns: 1.2fr 0.8fr;
          gap: 60px;
          align-items: center;
        }

        /* ================= TEXT ================= */
        .bizna-text h2 {
          font-size: 2.4rem;
          margin-bottom: 20px;
          color: #0b1c3d;
        }

        .bizna-text .best-for {
          font-size: 1.1rem;
          margin-bottom: 30px;
          color: #333;
        }

        .bizna-text .best-for strong {
          color: #0b1c3d;
        }

        .bizna-features {
          list-style: none;
          padding: 0;
          margin: 0;
        }

        .bizna-features li {
          display: flex;
          align-items: flex-start;
          margin-bottom: 15px;
          font-size: 1.05rem;
          color: #222;
        }

        .bizna-icon {
          color: #0b1c3d;
          margin-right: 14px;
          margin-top: 5px;
          flex-shrink: 0;
        }

        /* ================= POSTER ================= */
        .bizna-poster {
          width: 100%;
          border-radius: 24px;
          box-shadow: 0 20px 45px rgba(0,0,0,0.15);
        }

        /* ================= RESPONSIVE ================= */
        @media (max-width: 900px) {
          .bizna-grid {
            grid-template-columns: 1fr;
          }

          .bizna-poster {
            max-width: 400px;
            margin: 0 auto;
          }

          .bizna-hero h1 {
            font-size: 2.2rem;
          }
        }
      `}</style>

      <div className="bizna-container">
        {/* HERO */}
        <section className="bizna-hero">
          <h1>Bizna Starter Package</h1>
        </section>

        {/* CONTENT */}
        <section className="bizna-content">
          <div className="bizna-grid">
            {/* LEFT: DETAILS */}
            <div className="bizna-text">
              <h2>Bizna Starter Package</h2>

              <p className="best-for">
                <strong>BEST FOR:</strong> Start-ups and small businesses wanting
                an affordable, simple, professional website to establish an
                online presence.
              </p>

              <ul className="bizna-features">
                <li><FaCheck className="bizna-icon" /> Simple, easy-to-use website</li>
                <li><FaCheck className="bizna-icon" /> Mobile & tablet optimized</li>
                <li><FaCheck className="bizna-icon" /> Custom & dynamic design features</li>
                <li><FaCheck className="bizna-icon" /> Basic chatbot integration</li>
                <li><FaCheck className="bizna-icon" /> Social media integration</li>
                <li><FaCheck className="bizna-icon" /> Unlimited revisions during development</li>
                <li><FaCheck className="bizna-icon" /> 3 months free support</li>
                <li><FaCheck className="bizna-icon" /> Unlimited corporate emails</li>
                <li><FaCheck className="bizna-icon" /> FREE domain & hosting</li>
              </ul>
            </div>

            {/* RIGHT: POSTER */}
            <div>
              <img
                src={posterImage}
                alt="Bizna Starter Package Poster"
                className="bizna-poster"
              />
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default BiznaStarter;
