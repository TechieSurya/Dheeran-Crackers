import React, { useEffect, useState } from 'react'

const AboutBanner = () => {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section className="relative h-[70vh] md:h-[85vh] w-full overflow-hidden flex items-center justify-center">

      {/* Parallax Background Image */}
      <div
        className="absolute inset-0 w-full h-full"
        style={{ transform: `translateY(${scrollY * 0.5}px)` }}
      >
        <img
          src="https://images.unsplash.com/photo-1531928351158-2f736078e0a7?auto=format&fit=crop&w=2000&q=80"
          alt="About Banner Fireworks"
          className="absolute inset-0 w-full h-full object-cover scale-110"
        />
      </div>

      {/* Gradient Overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0F0F2D]/60 via-[#1A1A3D]/85 to-[#0F0F2D]/95"></div>
      <div className="absolute inset-0 bg-gradient-to-r from-[#D4AF37]/10 via-transparent to-[#FF6B35]/10"></div>

      {/* Animated Sparkles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-[#D4AF37] rounded-full animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${2 + Math.random() * 2}s`,
              opacity: 0.3 + Math.random() * 0.7,
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="relative text-center text-white px-6 z-10 max-w-5xl mx-auto">
        {/* Small Badge */}
        <div className="inline-block mb-6 px-6 py-2 bg-[#D4AF37]/20 backdrop-blur-sm border border-[#D4AF37]/40 rounded-full">
          <span className="text-[#D4AF37] text-sm md:text-base font-semibold tracking-wider">
            ✨ TRUSTED SINCE 2018
          </span>
        </div>

        {/* Main Heading */}
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-extrabold tracking-tight mb-6">
          <span className="bg-gradient-to-r from-[#D4AF37] via-[#FFD700] to-[#D4AF37] bg-clip-text text-transparent animate-pulse">
            Our Story
          </span>
        </h1>

        {/* Subtitle */}
        <p className="text-xl md:text-2xl lg:text-3xl max-w-3xl mx-auto leading-relaxed text-gray-200 font-light mb-8">
          Illuminating celebrations with <span className="text-[#D4AF37] font-semibold">safety</span>,
          <span className="text-[#FF6B35] font-semibold"> joy</span>, and
          <span className="text-[#D4AF37] font-semibold"> trust</span> for over half a decade
        </p>

        {/* Stats Row */}
        <div className="flex flex-wrap justify-center gap-8 md:gap-12 mt-10">
          {[
            { num: '10K+', label: 'Happy Customers' },
            { num: '5+', label: 'Years Experience' },
            { num: '100%', label: 'Safety Certified' },
          ].map((stat, idx) => (
            <div key={idx} className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-[#D4AF37]">{stat.num}</div>
              <div className="text-sm md:text-base text-gray-300 mt-1 font-medium">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-12 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-[#D4AF37]/50 rounded-full flex items-start justify-center p-2">
            <div className="w-1.5 h-3 bg-[#D4AF37] rounded-full animate-pulse"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutBanner;
