// src/App.jsx
import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';

// Import Pages
import Home from './Home';
import Services from './Services';
import About from './About';
import Portfolio from './Portfolio';
import Contact from './Contact';
import BiznaStarter from './BiznaStarter';
import SmallBusiness from './SmallBusiness';
import Corporate from './Corporate';
import Ecommerce from './Ecommerce';
import DesignBranding from './DesignBranding'; 


export default function App() {
  return (
    <div className="App">
      <Header />
      
      {/* This section controls which page is shown */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/services" element={<Services />} />
        <Route path="/about" element={<About />} />
        <Route path="/portfolio" element={<Portfolio />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/BiznaStarter" element={<BiznaStarter />} />
        <Route path="/SmallBusiness" element={<SmallBusiness />} />
        <Route path="/Corporate" element={<Corporate />} />
        <Route path="/Ecommerce" element={<Ecommerce />} />
        <Route path="/design-branding" element={<DesignBranding />} />
      </Routes>

      <Footer />
    </div>
  );
}