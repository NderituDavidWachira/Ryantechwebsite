import React from 'react';
import {
  FaLaptop,
  FaStore,
  FaShoppingCart,
  FaBuilding,
  FaMobileAlt,
  FaSearch,
  FaWhatsapp
} from 'react-icons/fa';

const Services = () => {

  const whatsappNumber = "254720475664";

  const services = [
    {
      id: 1,
      title: "Bizna Starter Package",
      price: "KSh 34,600",
      icon: <FaLaptop />,
      desc: "Best for start-ups and small business wanting an affordable,simple,professional websites to establish online presence."
    },
    {
      id: 2,
      title: "Standard Biz",
      price: "KSh 65,200",
      icon: <FaStore />,
      desc: "Best for small or growing businesses needing a professional website with advanced tools,knowledge base, and chatbot intergration."
    },
    {
      id: 3,
      title: "Corporate Package",
      price: "KSh 98,400",
      icon: <FaBuilding />,
      desc: "Best for Medium to large business,associations, or online retailers needing advanced website, SEO, and chatbot features."
    },
    {
      id: 4,
      title: "E-commerce Package",
      price: "KSh 120,850",
      icon: <FaShoppingCart />,
      desc: "Best for business aiming to sell products online. Manage inventory and provide seamless e-commerce customer experiences."
    },
    {
      id: 5,
      title: "Custom Elite",
      price: "Custom Quote",
      icon: <FaMobileAlt />,
      desc: "Ryantech's Custom web Design Package is quoted based on your specific scope of work, ensuring a tailored, scalable website built exactly to your business needs, no templates, no unncecessary costs."
    },
    {
      id: 6,
      title: "Mobile Apps",
      price: "Custom Quote",
      icon: <FaSearch />,
      desc: "Custom Android and iOS applications to extend your business reach to mobile users."
    }
  ];

  const handleWhatsAppClick = (service) => {
    const message = `Hello Ryantech, I am interested in the *${service.title}* (${service.price}). Can you please give me more details?`;
    window.open(
      `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`,
      "_blank"
    );
  };

  return (
    <section className="services-section">
      <div className="services-grid">
        {services.map(service => (
          <div key={service.id} className="service-card">
            <div className="icon-box">{service.icon}</div>

            <h3>{service.title}</h3>
            <span className="price-tag">{service.price}</span>

            <p className="description">{service.desc}</p>

            <button
              className="whatsapp-btn"
              onClick={() => handleWhatsAppClick(service)}
            >
              <FaWhatsapp /> Talk to Us Now
            </button>
          </div>
        ))}
      </div>

      <style>{`
        :root {
          --header-bg: #E6E6E6;
          --primary-orange: #FCA311;
        }

        /* ================= SECTION ================= */
        .services-section {
          margin-top: -150px; 
          padding: 100px 5%;
          position: relative;
          z-index: 20;
        }

        .services-grid {
          max-width: 1300px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 45px;
        }

        /* ================= CARD ================= */
        .service-card {
          background: var(--header-bg); /* matched with header */
          padding: 45px 35px;
          border-radius: 18px;
          border-top: 4px solid var(--primary-orange);
          box-shadow: 0 25px 50px rgba(0,0,0,0.1);
          transition: all 0.35s ease;
          display: flex;
          flex-direction: column;
          transform: translateY(-5px); 
        }

        /* stagger effect */
        .service-card:nth-child(odd) { transform: translateY(-8px); }
        .service-card:nth-child(even) { transform: translateY(-3px); }

        .service-card:hover {
          transform: translateY(-15px);
          box-shadow: 0 40px 80px rgba(0,0,0,0.15);
        }

        /* ================= ICON ================= */
        .icon-box {
          width: 75px;
          height: 75px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 2.2rem;
          color: var(--primary-orange);
          background: radial-gradient(circle at top, rgba(255,165,0,0.35), rgba(255,165,0,0.08));
          margin-bottom: 25px;
        }

        /* ================= TEXT ================= */
        .service-card h3 {
          color: #1a1a1a;
          font-size: 1.45rem;
          margin-bottom: 6px;
        }

        .price-tag {
          color: var(--primary-orange);
          font-weight: 700;
          font-size: 1.1rem;
          margin-bottom: 18px;
          display: inline-block;
        }

        .description {
          color: #444444;
          font-size: 0.98rem;
          line-height: 1.7;
          margin-bottom: 32px;
          flex-grow: 1;
        }

        /* ================= CTA ================= */
        .whatsapp-btn {
          border: none;
          cursor: pointer;
          background: linear-gradient(135deg, #25D366, #1db954);
          color: #fff;
          font-weight: 600;
          font-size: 0.95rem;
          padding: 14px 22px;
          border-radius: 30px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          transition: all 0.3s ease;
        }

        .whatsapp-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 12px 30px rgba(37,211,102,0.3);
        }

        /* ================= MOBILE ================= */
        @media (max-width: 768px) {
          .services-section {
            margin-top: -40px;
            padding: 80px 20px;
          }
        }
      `}</style>
    </section>
  );
};

export default Services;
