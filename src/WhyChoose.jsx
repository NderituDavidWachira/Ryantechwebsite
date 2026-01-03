// src/WhyChoose.jsx
import React from 'react';
import { FaRocket, FaHeadset, FaGem, FaClock } from 'react-icons/fa';

const WhyChoose = () => {
  const reasons = [
    {
      icon: <FaRocket />,
      title: "Fast Performance",
      desc: "Optimized code for lightning-fast load speeds."
    },
    {
      icon: <FaHeadset />,
      title: "24/7 Support",
      desc: "We are always here to help you manage your site."
    },
    {
      icon: <FaGem />,
      title: "Quality Design",
      desc: "Modern, responsive, and aesthetic layouts."
    },
    {
      icon: <FaClock />,
      title: "On-Time Delivery",
      desc: "We respect deadlines and deliver projects on time."
    }
  ];

  return (
    <section className="why-choose-section">
      <div className="why-content">
        <h2>Why Choose <span className="highlight">Ryan Tech?</span></h2>
        <p className="intro-text">
          We combine technical expertise with creative design to deliver websites 
          that not only look good but actually work for your business.
        </p>
        
        <div className="reasons-grid">
          {reasons.map((reason, index) => (
            <div key={index} className="reason-card">
              <div className="reason-icon">{reason.icon}</div>
              <h4>{reason.title}</h4>
              <p>{reason.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .why-choose-section {
          padding: 80px 5%;
          background-color: #0d0d0d;
          color: white;
          text-align: center;
        }
        .why-content h2 { font-size: 2.5rem; margin-bottom: 20px; }
        .intro-text {
          max-width: 700px;
          margin: 0 auto 50px;
          color: #ccc;
          line-height: 1.6;
        }
        .highlight { color: var(--primary-orange); }

        .reasons-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 40px;
        }

        .reason-card {
          padding: 20px;
          background: #1a1a1a;
          border-radius: 8px;
          transition: 0.3s;
        }
        .reason-card:hover { background: #222; transform: translateY(-5px); }

        .reason-icon {
          font-size: 2.5rem;
          color: var(--primary-blue);
          margin-bottom: 15px;
        }
        .reason-card h4 { font-size: 1.2rem; margin-bottom: 10px; }
        .reason-card p { font-size: 0.9rem; color: #aaa; }
      `}</style>
    </section>
  );
};

export default WhyChoose;