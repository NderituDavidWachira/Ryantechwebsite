// src/Home.jsx
import React from 'react';
import Hero from './Hero';
import Services from './Services';

const Home = () => {
  return (
    <div className="home-wrapper" style={{ backgroundColor: '#121212' }}>
      <Hero />
      <Services />
    </div>
  );
};
export default Home;