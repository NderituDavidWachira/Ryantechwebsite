import React from "react";
import { FaCheck } from "react-icons/fa";
import posterImage from "/Ecommerce.jpeg";

const EcommercePackage = () => {
  return (
    <>
      <style>{`
        /* ================= BASE ================= */
        .ep-container {
          font-family: 'Inter', sans-serif;
          background: #ffffff;
          color: #1a1a1a;
          line-height: 1.7;
        }

        /* ================= HERO ================= */
        .ep-hero {
          position: relative;
          height: 60vh;
          background:
            linear-gradient(rgba(0,0,0,0.65), rgba(0,0,0,0.65)),
            url("https://images.unsplash.com/photo-1515168833906-d2a3b82b302a?auto=format&fit=crop&w=1950&q=80");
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

        /* Fade effect under hero */
        .ep-hero::after {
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

        .ep-hero h1 {
          font-size: 3.4rem;
          font-weight: 800;
          z-index: 2;
        }

        /* ================= CONTENT ================= */
        .ep-content {
          max-width: 1200px;
          margin: 0 auto;
          padding: 80px 20px;
        }

        .ep-grid {
          display: grid;
          grid-template-columns: 1.2fr 0.8fr;
          gap: 60px;
          align-items: center;
        }

        /* ================= TEXT ================= */
        .ep-text h2 {
          font-size: 2.4rem;
          margin-bottom: 10px;
          color: #0b1c3d;
        }

        .ep-best-for {
          font-size: 1.1rem;
          margin-bottom: 30px;
          color: #333;
        }

        .ep-best-for strong {
          color: #0b1c3d;
        }

        .ep-features {
          list-style: none;
          padding: 0;
          margin: 0;
        }

        .ep-features li {
          display: flex;
          align-items: flex-start;
          margin-bottom: 14px;
          font-size: 1.05rem;
          color: #222;
        }

        .ep-icon {
          color: #0b1c3d;
          margin-right: 14px;
          margin-top: 5px;
          flex-shrink: 0;
        }

        /* ================= POSTER ================= */
        .ep-poster {
          width: 100%;
          border-radius: 26px;
          box-shadow: 0 22px 50px rgba(0,0,0,0.18);
        }

        /* ================= RESPONSIVE ================= */
        @media (max-width: 900px) {
          .ep-grid {
            grid-template-columns: 1fr;
          }

          .ep-poster {
            max-width: 420px;
            margin: 0 auto;
          }

          .ep-hero h1 {
            font-size: 2.3rem;
          }
        }
      `}</style>

      <div className="ep-container">
        {/* HERO */}
        <section className="ep-hero">
          <h1>E-Commerce Website</h1>
        </section>

        {/* CONTENT */}
        <section className="ep-content">
          <div className="ep-grid">
            {/* LEFT */}
            <div className="ep-text">
              <h2>E-Commerce Website Package</h2>

              <p className="ep-best-for">
                <strong>BEST FOR:</strong> Businesses aiming to sell products
                online, manage inventory, and provide seamless e-commerce
                customer experiences.
              </p>

              <ul className="ep-features">
                <li><FaCheck className="ep-icon" /> All Corporate Package features</li>
                <li><FaCheck className="ep-icon" /> Simple, easy-to-use website</li>
                <li><FaCheck className="ep-icon" /> Advanced e-commerce setup (product catalog, shopping cart, payment gateways)</li>
                <li><FaCheck className="ep-icon" /> MPESA & card payment integration</li>
                <li><FaCheck className="ep-icon" /> Product filtering & search</li>
                <li><FaCheck className="ep-icon" /> Inventory management system</li>
                <li><FaCheck className="ep-icon" /> Customer account management</li>
                <li><FaCheck className="ep-icon" /> Dynamic product pages</li>
                <li><FaCheck className="ep-icon" /> SEO optimized for products</li>
                <li><FaCheck className="ep-icon" /> Advanced chatbot</li>
                <li><FaCheck className="ep-icon" /> Knowledge base for customer support</li>
                <li><FaCheck className="ep-icon" /> Unlimited corporate emails</li>
                <li><FaCheck className="ep-icon" /> Unlimited revisions during development</li>
                <li><FaCheck className="ep-icon" /> 3 months free support</li>
                <li><FaCheck className="ep-icon" /> Free annual domain & hosting</li>
                <li><FaCheck className="ep-icon" /> SSL-secured website</li>
              </ul>
            </div>

            {/* RIGHT */}
            <div>
              <img
                src={posterImage}
                alt="E-Commerce Website Poster"
                className="ep-poster"
              />
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default EcommercePackage;
