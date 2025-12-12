import React, { useEffect, useState } from 'react';

import card from '../../assets/image1.jpg'

const AboutBanner = () => {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="relative w-full px-4 py-16 font-family 
       overflow-hidden">

      {/* ⭐ Background Image as <img /> */}
      <img
        src={card} // ← Change to your image path
        alt="Our Story Background"
        className="absolute inset-0 w-full h-full object-cover opacity-100"
        style={{ transform: `translateY(${scrollY * 0.3}px)` }} // Optional parallax
      />

      {/* Optional dark overlay for readability 
      <div className="absolute inset-0 bg-black/40"></div>*/}

      {/* ⭐ Content */}
      <div className="relative max-w-5xl mx-auto text-center text-white z-10">
        
        {/* Badge */}
        <h2 className="inline-block px-7 py-2 rounded-full text-sm font-bold 
          shadow-md border border-red-300 bg-red-100/80 
          uppercase tracking-[0.25em] text-blue-800">
          🌟 TRUSTED SINCE 2018
        </h2>

        {/* Heading */}
        <h1 className="text-2xl md:text-4xl font-extrabold mt-3 py-5 
          bg-gradient-to-r from-red-600 via-red-500 to-yellow-500 
          bg-clip-text text-transparent drop-shadow-xs">
          Our Story
        </h1>

        {/* Subtitle */}
        <p className="text-md text-white max-w-xl mx-auto leading-relaxed">
          Illuminating celebrations with safety, joy, and trust for over half a
          decade — serving 10K+ happy customers with certified quality.
        </p>

        {/* Stats Cards */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6 text-white">

          <div className="backdrop-blur-xl bg-white/10 p-6 rounded-2xl shadow-lg
           border border-white/20 ">
            <h3 className="text-4xl font-bold">10K+</h3>
            <p className="mt-2 ">Happy Customers</p>
          </div>

          <div className="backdrop-blur-xl bg-white/10 p-6 rounded-2xl shadow-lg border
           border-white/20">
            <h3 className="text-4xl font-bold">5+</h3>
            <p className="mt-2 ">Years Experience</p>
          </div>

          <div className="backdrop-blur-xl bg-white/10 p-6 rounded-2xl shadow-lg border 
          border-white/20">
            <h3 className="text-4xl font-bold">100%</h3>
            <p className="mt-2 ">Safety Certified</p>
          </div>

        </div>
      </div>
    </div>
  );
};

export default AboutBanner;
