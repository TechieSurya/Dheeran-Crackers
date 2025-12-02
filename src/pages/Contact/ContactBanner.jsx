import React from 'react'

const ContactBanner = () => {
  return (
    <section className="relative h-[75vh] md:h-[85vh] flex items-center justify-center overflow-hidden">

      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1423666639041-f56000c27a9a?auto=format&fit=crop&w=2000&q=80"
          alt="Contact Banner"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Gradient Overlays */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0F0F2D]/90 via-[#1A1A3D]/85 to-[#0F0F2D]/95"></div>
      <div className="absolute inset-0 bg-gradient-to-t from-[#D4AF37]/20 via-transparent to-transparent"></div>

      {/* Floating Particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(30)].map((_, i) => (
          <div
            key={i}
            className="absolute bg-[#D4AF37] rounded-full opacity-20"
            style={{
              width: `${Math.random() * 6 + 2}px`,
              height: `${Math.random() * 6 + 2}px`,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animation: `float ${5 + Math.random() * 10}s ease-in-out infinite`,
              animationDelay: `${Math.random() * 5}s`,
            }}
          />
        ))}
      </div>

      {/* Main Content */}
      <div className="relative text-center text-white px-6 z-10 max-w-5xl mx-auto">

        {/* Icon */}
        <div className='space-x-4'>
        <div className="inline-flex items-center justify-center w-10 h-10 
        bg-gradient-to-br from-[#D4AF37]/20 to-[#FF6B35]/20 backdrop-blur-sm 
        border-2 border-[#D4AF37]/40 rounded-full mb-8 animate-pulse">
          <span className="text-2xl">📞</span>
        </div>

        {/* Small Badge */}
        <div className="inline-block mb-6 px-6 py-2 bg-[#D4AF37]/20 backdrop-blur-sm border border-[#D4AF37]/40 rounded-full">
          <span className="text-[#D4AF37] text-sm md:text-base font-semibold tracking-wider">
             WE'RE HERE TO HELP
          </span>
        </div>
        </div>

        {/* Main Heading */}
        <h1 className="text-5xl md:text-7xl lg:text-6xl font-extrabold tracking-tight mb-6 leading-tight">
          <span className=" bg-gradient-to-r from-white via-gray-100 to-white bg-clip-text text-transparent">
            Get in
          </span> <span className=" bg-gradient-to-r from-[#D4AF37] via-[#FFD700] to-[#FF6B35] bg-clip-text text-transparent">
            Touch
          </span>
           
        </h1>

        {/* Subtitle */}
        <p className="text-xl md:text-2xl lg:text-2xl max-w-3xl mx-auto leading-relaxed text-gray-200 font-light mb-10">
          Have questions? We'd love to hear from you. Send us a message and we'll respond as soon as possible.
        </p>

        {/* Quick Contact Options */}
        <div className="flex flex-wrap justify-center gap-4 md:gap-6">
          <a
            href="tel:+919876543210"
            className="group flex items-center gap-3 px-6 py-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full hover:bg-[#D4AF37] hover:border-[#D4AF37] transition-all duration-300"
          >
            <span className="text-2xl">📱</span>
            <span className="font-semibold">Call Us</span>
          </a>

          <a
            href="mailto:support@yourbrand.com"
            className="group flex items-center gap-3 px-6 py-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full hover:bg-[#FF6B35] hover:border-[#FF6B35] transition-all duration-300"
          >
            <span className="text-2xl">✉️</span>
            <span className="font-semibold">Email Us</span>
          </a>

          <a
            href="https://wa.me/919876543210"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-3 px-6 py-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full hover:bg-green-500 hover:border-green-500 transition-all duration-300"
          >
            <span className="text-2xl">💬</span>
            <span className="font-semibold">WhatsApp</span>
          </a>
        </div>

        {/* Scroll Indicator
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="flex flex-col items-center gap-2">
            <div className="w-6 h-10 border-2 border-[#D4AF37]/50 rounded-full flex items-start justify-center p-2">
              <div className="w-1.5 h-3 bg-[#D4AF37] rounded-full animate-pulse"></div>
            </div>
            <span className="text-xs text-gray-400 tracking-wider">SCROLL DOWN</span>
          </div>
        </div> */}
      </div>

      {/* CSS for floating animation */}
      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) translateX(0px); }
          25% { transform: translateY(-20px) translateX(10px); }
          50% { transform: translateY(-10px) translateX(-10px); }
          75% { transform: translateY(-15px) translateX(5px); }
        }
      `}</style>
    </section>
  );
};

export default ContactBanner;
