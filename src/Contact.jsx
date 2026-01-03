import React from 'react';
import { 
  FaPhoneAlt, 
  FaEnvelope, 
  FaMapMarkerAlt, 
  FaWhatsapp, 
  FaComments, 
  FaFileContract, 
  FaRocket 
} from 'react-icons/fa';

const Contact = () => {
  return (
    <section className="contact-section">
      <div className="container">

        {/* Section Header */}
        <div className="section-header">
          <span className="subtitle">Get In Touch</span>
          <h1 className="title">Contact Us</h1>
          <div className="underline"></div>
          <p className="header-desc">
            Ready to start your digital transformation? Reach out to us for quotes, 
            support, or general inquiries.
          </p>
        </div>

        <div className="contact-grid">

          {/* LEFT COLUMN: Main Contact Info */}
          <div className="primary-contact">
            <h3>General Inquiries</h3>
            <p className="section-intro">
              For general questions about our services, pricing, or to schedule a meeting, 
              please use the contact details below.
            </p>
            
            <div className="contact-cards">
              {/* Phone */}
              <div className="card">
                <div className="icon-box"><FaPhoneAlt /></div>
                <div className="card-info">
                  <h4>Call Us</h4>
                  <p>+254 720 475 664</p>
                </div>
              </div>

              {/* WhatsApp */}
              <div className="card">
                <div className="icon-box"><FaWhatsapp /></div>
                <div className="card-info">
                  <h4>WhatsApp</h4>
                  <p>+254 720 475 664</p>
                </div>
              </div>

              {/* Email */}
              <div className="card">
                <div className="icon-box"><FaEnvelope /></div>
                <div className="card-info">
                  <h4>Email</h4>
                  <p>info@ryantech.co.ke</p>
                </div>
              </div>

              {/* Location */}
              <div className="card">
                <div className="icon-box"><FaMapMarkerAlt /></div>
                <div className="card-info">
                  <h4>Visit Us</h4>
                  <p>Luther Plaza, Nyerere Rd, Nairobi</p>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Departments & Process */}
          <div className="secondary-info">
            
            {/* 1. Departments Section */}
            <div className="info-block">
              <h3>Specific Departments</h3>
              <p className="small-text">Direct your inquiry to the right team for a faster response.</p>
              
              <div className="dept-list">
                <div className="dept-item">
                  <strong>Quotes:</strong>
                  <span>Info@ryantech.co.ke</span>
                </div>
                <div className="dept-item">
                  <strong>Technical Support:</strong>
                  <span>dev@ryantech.co.ke</span>
                </div>
                <div className="dept-item">
                  <strong>Careers:</strong>
                  <span>Info@ryantech.co.ke</span>
                </div>
              </div>
            </div>

            {/* 2. "What Happens Next" Process */}
            <div className="info-block process-block">
              <h3>What Happens Next?</h3>
              <div className="steps-wrapper">
                
                <div className="step">
                  <div className="step-icon"><FaComments /></div>
                  <div className="step-text">
                    <strong>1. Consultation</strong>
                    <p>We discuss your requirements and business goals.</p>
                  </div>
                </div>

                <div className="step">
                  <div className="step-icon"><FaFileContract /></div>
                  <div className="step-text">
                    <strong>2. Proposal</strong>
                    <p>We send a detailed plan, timeline, and quote.</p>
                  </div>
                </div>

                <div className="step">
                  <div className="step-icon"><FaRocket /></div>
                  <div className="step-text">
                    <strong>3. Kickoff</strong>
                    <p>Once approved, we start building your solution immediately.</p>
                  </div>
                </div>

              </div>
            </div>

          </div>

        </div>
      </div>

      <style>{`
        :root {
          --primary-orange: #FCA311;
          --dark-blue: #0f172a;
          --light-bg: #f8fafc;
          --white: #ffffff;
          --text-gray: #64748b;
          --border-light: #e2e8f0;
        }

        .contact-section {
          padding: 100px 5% 80px;
          background: var(--light-bg);
          font-family: 'Inter', sans-serif;
          min-height: 80vh;
        }

        .container {
          max-width: 1100px;
          margin: 0 auto;
        }

        /* HEADER */
        .section-header { text-align: center; margin-bottom: 60px; }
        .subtitle { 
          color: var(--primary-orange); 
          font-weight: 700; 
          text-transform: uppercase; 
          font-size: 0.85rem; 
          letter-spacing: 1px;
        }
        .title { 
          font-size: 2.5rem; 
          margin: 10px 0; 
          color: var(--dark-blue); 
          font-weight: 800; 
        }
        .underline { 
          width: 50px; height: 4px; 
          background: var(--primary-orange); 
          margin: 0 auto 20px; 
          border-radius: 2px;
        }
        .header-desc {
          max-width: 600px;
          margin: 0 auto;
          color: var(--text-gray);
          font-size: 1.05rem;
          line-height: 1.6;
        }

        /* GRID LAYOUT */
        .contact-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 50px;
          align-items: start;
        }

        /* LEFT COLUMN */
        .primary-contact h3 {
          font-size: 1.5rem;
          color: var(--dark-blue);
          margin-bottom: 10px;
        }
        .section-intro {
          color: var(--text-gray);
          margin-bottom: 30px;
          line-height: 1.6;
        }

        .contact-cards {
          display: grid;
          grid-template-columns: 1fr 1fr; /* 2x2 Grid for cards */
          gap: 20px;
        }

        .card {
          background: var(--white);
          padding: 25px 20px;
          border-radius: 12px;
          border: 1px solid var(--border-light);
          text-align: center;
          transition: 0.3s;
        }
        .card:hover {
          transform: translateY(-5px);
          box-shadow: 0 10px 25px rgba(0,0,0,0.05);
          border-color: var(--primary-orange);
        }

        .icon-box {
          width: 50px; height: 50px;
          background: #fff8e6;
          color: var(--primary-orange);
          border-radius: 50%;
          display: flex; align-items: center; justify-content: center;
          font-size: 1.2rem;
          margin: 0 auto 15px;
        }

        .card-info h4 {
          font-size: 1rem;
          margin-bottom: 5px;
          color: var(--dark-blue);
        }
        .card-info p {
          font-size: 0.9rem;
          color: var(--text-gray);
          margin: 0;
          word-break: break-word;
        }

        /* RIGHT COLUMN */
        .secondary-info {
          display: flex;
          flex-direction: column;
          gap: 30px;
        }

        .info-block {
          background: var(--white);
          padding: 30px;
          border-radius: 12px;
          border: 1px solid var(--border-light);
          box-shadow: 0 4px 6px rgba(0,0,0,0.02);
        }

        .info-block h3 {
          font-size: 1.3rem;
          color: var(--dark-blue);
          margin-bottom: 10px;
          border-left: 4px solid var(--primary-orange);
          padding-left: 15px;
        }
        .small-text {
          font-size: 0.9rem;
          color: var(--text-gray);
          margin-bottom: 20px;
        }

        /* Departments List */
        .dept-list {
          display: flex;
          flex-direction: column;
          gap: 15px;
        }
        .dept-item {
          display: flex;
          justify-content: space-between;
          padding-bottom: 10px;
          border-bottom: 1px dashed var(--border-light);
          font-size: 0.95rem;
        }
        .dept-item:last-child { border-bottom: none; }
        .dept-item strong { color: var(--dark-blue); }
        .dept-item span { color: var(--text-gray); }

        /* Process Steps */
        .steps-wrapper {
          margin-top: 20px;
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .step {
          display: flex;
          gap: 15px;
          align-items: flex-start;
        }

        .step-icon {
          color: var(--primary-orange);
          font-size: 1.2rem;
          margin-top: 3px;
          background: #fff8e6;
          padding: 8px;
          border-radius: 6px;
        }

        .step-text strong {
          display: block;
          color: var(--dark-blue);
          margin-bottom: 3px;
        }
        .step-text p {
          font-size: 0.9rem;
          color: var(--text-gray);
          margin: 0;
          line-height: 1.4;
        }

        /* RESPONSIVE */
        @media (max-width: 900px) {
          .contact-grid { grid-template-columns: 1fr; }
        }
        @media (max-width: 500px) {
          .contact-cards { grid-template-columns: 1fr; }
        }
      `}</style>
    </section>
  );
};

export default Contact;