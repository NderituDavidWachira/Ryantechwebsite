import React, { useState, useEffect } from 'react';
import { FaChevronLeft, FaChevronRight, FaWhatsapp } from 'react-icons/fa'; 
import { useNavigate } from 'react-router-dom';

const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const navigate = useNavigate();
  const whatsappNumber = "254720475664";

  const slides = [
    { id: 0, title: "Bizna Starter Website", subtitle: "Simple, Stunning Online Presence." },
    { id: 1, title: "Standard Biz Package", subtitle: "Big Impact for Local Businesses." },
    { id: 2, title: "E-Commerce Website", subtitle: "Turn Clicks into Customers." },
    { id: 3, title: "Corporate Website", subtitle: "Professional. Polished. Perfect." }
  ];

  useEffect(() => {
    const slideInterval = setInterval(() => nextSlide(), 6000);
    return () => clearInterval(slideInterval);
  }, [currentSlide]);

  const nextSlide = () => setCurrentSlide(prev => (prev === slides.length - 1 ? 0 : prev + 1));
  const prevSlide = () => setCurrentSlide(prev => (prev === 0 ? slides.length - 1 : prev - 1));

  const handleWhatsAppQuote = () => {
    const currentPackage = slides[currentSlide].title;
    const message = `Hello Ryantech, I viewed your website and I am interested in getting a quote for the *${currentPackage}*.`; 
    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  };

  return (
    <section className="hero-section">
      {/* YOUTUBE VIDEO BACKGROUND */}
      <div className="video-background">
        <iframe
          src="https://www.youtube.com/embed/EFmxPMdBqmU?autoplay=1&mute=1&loop=1&playlist=EFmxPMdBqmU&controls=0&showinfo=0&modestbranding=1"
          title="YouTube video player"
          frameBorder="0"
          allow="autoplay; fullscreen; encrypted-media; picture-in-picture"
          allowFullScreen
        ></iframe>
      </div>

      {/* DARK OVERLAY */}
      <div className="hero-overlay"></div>

      {/* CONTENT */}
      <div className="hero-content">
        <div className="slide-container" key={currentSlide}>
          <h1 className="hero-title">{slides[currentSlide].title}</h1>
          <div className="underline"></div>
          <p className="hero-subtitle">{slides[currentSlide].subtitle}</p>

          <div className="btn-group">
            <button className="cta-btn primary" onClick={() => navigate('/About')}>
              View Our Work
            </button>
            <button className="cta-btn secondary" onClick={handleWhatsAppQuote}>
              <FaWhatsapp style={{ fontSize: '1.2rem' }} /> Get Quote
            </button>
          </div>
        </div>

        {/* Navigation Arrows */}
        <button className="arrow left" onClick={prevSlide}><FaChevronLeft /></button>
        <button className="arrow right" onClick={nextSlide}><FaChevronRight /></button>

        {/* Side Dots */}
        <div className="side-nav">
          {slides.map((slide, index) => (
            <div 
              key={slide.id} 
              className={`dot ${index === currentSlide ? 'active' : ''}`}
              onClick={() => setCurrentSlide(index)}
            ></div>
          ))}
        </div>
      </div>

      <style>{`
        .hero-section { position: relative; height: 60vh; width: 100%; display: flex; align-items: center; justify-content: center; overflow: hidden; background: #000; }
        .video-background { position: absolute; top: 0; left: 0; width: 100%; height: 100%; z-index: 0; overflow: hidden; }
        .video-background iframe { width: 100%; height: 100%; object-fit: cover; }
        .hero-overlay { position: absolute; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.7); z-index: 2; }
        .hero-content { position: relative; z-index: 3; width: 85%; max-width: 1200px; display: flex; align-items: center; justify-content: space-between; padding-top: 30px; }
        .slide-container { max-width: 700px; animation: fadeUp 0.8s ease-out; }
        .hero-title { font-size: 3.5rem; color: #fff; margin: 0 0 10px 0; font-weight: 800; line-height: 1.1; }
        .underline { width: 60px; height: 5px; background: #fca311; margin-bottom: 20px; }
        .hero-subtitle { font-size: 1.3rem; color: #ccc; margin-bottom: 30px; font-weight: 400; }
        .btn-group { display: flex; gap: 15px; }
        .cta-btn { padding: 14px 35px; border: none; font-size: 1rem; font-weight: 600; cursor: pointer; transition: 0.3s; border-radius: 50px; display: flex; align-items: center; gap: 8px; }
        .cta-btn.primary { background: #fca311; color: white; }
        .cta-btn.primary:hover { background: white; color: black; transform: translateY(-3px); }
        .cta-btn.secondary { background: transparent; border: 2px solid #fff; color: #fff; }
        .cta-btn.secondary:hover { background: #fca311; border-color: #fca311; color: white; transform: translateY(-3px); }
        .arrow { position: absolute; top: 50%; transform: translateY(-50%); background: rgba(255,255,255,0.1); border: 1px solid rgba(255,255,255,0.2); color: white; width: 45px; height: 45px; border-radius: 50%; cursor: pointer; font-size: 1.2rem; display: flex; align-items: center; justify-content: center; transition: 0.3s; z-index: 10; }
        .arrow:hover { background: #fca311; border-color: #fca311; color: white; }
        .left { left: 20px; }
        .right { right: 20px; }
        .side-nav { position: absolute; right: 30px; top: 50%; transform: translateY(-50%); display: flex; flex-direction: column; gap: 12px; z-index: 10; }
        .dot { width: 10px; height: 10px; border-radius: 50%; background: #ccc; cursor: pointer; transition: 0.3s; }
        .dot.active { background: #fca311; transform: scale(1.5); }
        @keyframes fadeUp { from { opacity: 0; transform: translateY(15px); } to { opacity: 1; transform: translateY(0); } }
        @media (max-width: 1024px) { .arrow, .side-nav { display: none; } .hero-title { font-size: 2.5rem; } .hero-section { height: 60vh; } }
        @media (max-width: 768px) { .hero-title { font-size: 2rem; } .hero-subtitle { font-size: 1rem; } .btn-group { flex-direction: column; width: 100%; } .cta-btn { width: 100%; justify-content: center; } }
      `}</style>
    </section>
  );
};

export default Hero;
