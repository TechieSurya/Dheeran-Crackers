import React from 'react'

const WhoWeAre = () => {
  return (
    <section className="relative py-20 px-6 bg-gradient-to-br from-[#0F0F2D] via-[#1A1A3D] to-[#0F0F2D] text-white overflow-hidden">

      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle, #D4AF37 1px, transparent 1px)',
          backgroundSize: '50px 50px'
        }}></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">

          {/* Left Side - Image with Overlay */}
          <div className="relative group">
            <div className="relative overflow-hidden rounded-3xl shadow-2xl">
              {/* Main Image */}
              <img
                src="https://images.unsplash.com/photo-1478145787956-f6f12c59624d?auto=format&fit=crop&w=800&q=80"
                alt="Fireworks Celebration"
                className="w-full h-[500px] object-cover transform group-hover:scale-110 transition-transform duration-700"
              />

              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A3D]/90 via-transparent to-transparent"></div>

              {/* Floating Badge */}
              <div className="absolute bottom-8 left-8 bg-[#D4AF37] text-[#1A1A3D] px-6 py-3 rounded-full font-bold text-lg shadow-xl">
                🎆 5+ Years of Excellence
              </div>
            </div>

            {/* Decorative Elements */}
            <div className="absolute -top-4 -right-4 w-32 h-32 bg-[#D4AF37]/20 rounded-full blur-3xl"></div>
            <div className="absolute -bottom-4 -left-4 w-40 h-40 bg-[#FF6B35]/20 rounded-full blur-3xl"></div>
          </div>

          {/* Right Side - Content */}
          <div className="space-y-6">
            {/* Small Badge */}
            <div className="inline-block px-4 py-2 bg-[#D4AF37]/10 border border-[#D4AF37]/30 rounded-full">
              <span className="text-[#D4AF37] text-sm font-semibold tracking-wider">WHO WE ARE</span>
            </div>

            {/* Heading */}
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight">
              Bringing <span className="text-[#D4AF37]">Joy</span> to Every
              <span className="block mt-2 bg-gradient-to-r from-[#FF6B35] to-[#D4AF37] bg-clip-text text-transparent">
                Celebration
              </span>
            </h2>

            {/* Description */}
            <p className="text-lg md:text-xl text-gray-300 leading-relaxed">
              We are a <span className="text-[#D4AF37] font-semibold">trusted fireworks distributor</span> committed to delivering
              high-quality & safe crackers at affordable prices. Our team ensures
              festival joy reaches every home with <span className="text-[#FF6B35] font-semibold">responsibility and trust</span>.
            </p>

            {/* Feature Cards */}
            <div className="grid grid-cols-2 gap-4 pt-6">
              {[
                { icon: '🏆', title: 'Premium Quality', desc: 'PESO certified products' },
                { icon: '🔒', title: 'Safe & Tested', desc: 'Rigorous safety checks' },
                { icon: '💰', title: 'Best Prices', desc: 'Affordable for everyone' },
                { icon: '🚚', title: 'Fast Delivery', desc: 'On-time guaranteed' },
              ].map((item, idx) => (
                <div
                  key={idx}
                  className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-4 hover:bg-white/10 hover:border-[#D4AF37]/30 transition-all duration-300 group"
                >
                  <div className="text-3xl mb-2">{item.icon}</div>
                  <h4 className="font-bold text-white mb-1 group-hover:text-[#D4AF37] transition-colors">{item.title}</h4>
                  <p className="text-sm text-gray-400">{item.desc}</p>
                </div>
              ))}
            </div>

            {/* CTA Button */}
            <div className="pt-4">
              <button className="px-8 py-4 bg-gradient-to-r from-[#D4AF37] to-[#FFD700] text-[#1A1A3D] font-bold rounded-full hover:scale-105 transition-transform duration-300 shadow-xl hover:shadow-2xl">
                Explore Our Products →
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhoWeAre;


