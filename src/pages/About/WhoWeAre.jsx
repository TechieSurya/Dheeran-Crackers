import React from "react";

import { useNavigate } from "react-router-dom";

import images from "../../assets/images2.jpg";

const WhoWeAre = () => {

  const navigate = useNavigate();

  const goToProducts = () => {
    navigate("/products");
    window.scrollTo(0, 0); // 🔥 instant top (no visible scroll)
  };

  return (
    <section
      className="relative py-10 px-6 w-full  font-family
      bg-gradient-to-r from-orange-100 via-yellow-50 to-red-100 
       shadow-xl border border-red-200 overflow-hidden"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(circle, #D4AF37 1px, transparent 1px)",
            backgroundSize: "50px 50px",
          }}
        ></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Side - Image with Overlay */}
          <div className="relative group">
            <div className="relative overflow-hidden rounded-3xl shadow-2xl">
              {/* Main Image */}
              <img
                src={images}
                alt="Fireworks Celebration"
                className="w-full h-[500px] object-cover transform 
                group-hover:scale-110 transition-transform duration-700"
              />

              {/* Gradient Overlay */}
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#1A1A3D]/90
               via-transparent to-transparent"
              ></div>

              {/* Floating Badge */}
              <div
                className="absolute bottom-8 left-8 px-4 py-2 bg-gradient-to-r from-[#ff5100f1] cursor-pointer
              to-[#289bdd] text-white font-bold rounded-full hover:scale-105
               transition-transform duration-300 shadow-xl hover:shadow-2xl"
              >
               5+ Years of Excellence
              </div>
            </div>

            {/* Decorative Elements */}
            <div
              className="absolute -top-4 -right-4 w-32 h-32 bg-[#D4AF37]/20 
            rounded-full blur-3xl"
            ></div>
            <div
              className="absolute -bottom-4 -left-4 w-40 h-40 bg-[#FF6B35]/20 
            rounded-full blur-3xl"
            ></div>
          </div>

          {/* Right Side - Content */}
          <div className="space-y-6">
            {/* Small Badge */}
            <div
              className="inline-block px-4 py-2 bg-[#D4AF37]/10 border
             border-[#D4AF37]/30 rounded-full"
            >
              <span
                className="text-blue-800 text-sm font-semibold 
              tracking-wider"
              >
                WHO WE ARE
              </span>
            </div>

            {/* Heading */}
            <h2
              className="text-2xl md:text-4xl font-extrabold mt-3  
          bg-gradient-to-r from-red-600 via-red-500 to-yellow-500 
          bg-clip-text text-transparent drop-shadow-xs"
            >
              Bringing Joy to Every Celebration
            </h2>

            {/* Description */}
            <p className="text-md md:text-base text-gray-700 leading-relaxed">
              We are a{" "}
              <span className="text-[#D4AF37] font-semibold">
                trusted fireworks distributor
              </span>{" "}
              committed to delivering high-quality & safe crackers at affordable
              prices. Our team ensures festival joy reaches every home with{" "}
              <span className="text-[#FF6B35] font-semibold">
                responsibility and trust
              </span>
              .
            </p>

            {/* Feature Cards */}
            <div className="grid grid-cols-2 gap-4 pt-1">
              {[
                {
                  icon: "🏆",
                  title: "Premium Quality",
                  desc: "PESO certified products",
                },
                {
                  icon: "🔒",
                  title: "Safe & Tested",
                  desc: "Rigorous safety checks",
                },
                {
                  icon: "💰",
                  title: "Best Prices",
                  desc: "Affordable for everyone",
                },
                {
                  icon: "🚚",
                  title: "Fast Delivery",
                  desc: "On-time guaranteed",
                },
              ].map((item, idx) => (
                <div
                  key={idx}
                  className="bg-white/5 backdrop-blur-sm border border-white/10
                   rounded-2xl p-1 hover:bg-white/10 hover:border-[#D4AF37]/30 
                   transition-all duration-300 group"
                >
                  <div className="flex items-start gap-4">
                    {/* Icon */}
                    <div className="text-4xl text-[#D4AF37]">{item.icon}</div>

                    {/* Title + Description */}
                    <div>
                      <h4 className="font-bold text-[#D4AF37] mb-1 
                      group-hover:text-[#A90707] transition-colors">
                        {item.title}
                      </h4>

                      <p className="text-sm text-gray-600 leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* CTA Button */}
            <div className="pt-4">
              <button
                className="px-4 py-2 bg-gradient-to-r from-[#ff5100f1] cursor-pointer
              to-[#289bdd] text-white font-bold rounded-full hover:scale-105
               transition-transform duration-300 shadow-xl hover:shadow-2xl"
               onClick={goToProducts}
              >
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
