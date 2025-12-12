import React from "react";
import {
  HandThumbUpIcon, // for Trust
  ShieldCheckIcon, // for Safety
  SparklesIcon, // for Quality
  GlobeAltIcon, // for Sustainability
} from "@heroicons/react/24/solid";

const MissionVision = () => {
  return (
    <section
      className="relative py-10 px-6 bg-white text-black overflow-hidden
      font-family"
    >
      {/* Animated Background Circles 
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className="absolute top-20 left-10 w-64 h-64 bg-[#D4AF37]/10 
        rounded-full blur-3xl animate-pulse"
        ></div>
        <div
          className="absolute bottom-20 right-10 w-80 h-80 bg-[#FF6B35]/10 
        rounded-full blur-3xl animate-pulse"
          style={{ animationDelay: "1s" }}
        ></div>
      </div>*/}

      <div className="max-w-7xl mx-auto relative z-10 ">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div
            className="inline-block px-4 py-2 bg-[#D4AF37]/10 border
           border-[#D4AF37]/30 rounded-full mb-4"
          >
            <span
              className="text-blue-800 text-sm font-semibold 
            tracking-wider"
            >
              OUR PURPOSE
            </span>
          </div>

          <h2 className="text-2xl md:text-4xl  font-extrabold mb-4">
            <span
              className="bg-gradient-to-r from-red-600 via-red-500 to-yellow-500 
          bg-clip-text text-transparent drop-shadow-xs "
            >
              Mission & Vision
            </span>
          </h2>

          <p className="text-md text-gray-700 max-w-3xl mx-auto">
            Driven by purpose, guided by values, committed to excellence
          </p>
        </div>

        {/* Mission & Vision Grid */}
        <div className="grid lg:grid-cols-2 gap-8 mb-10">
          {/* Mission Card */}
          <div className="group relative bg-gradient-to-br from-white/5 to-white/10 
          backdrop-blur-sm border border-gray-200 rounded-3xl p-10
           hover:border-blue-500/50 transition-all duration-500 overflow-hidden">
            {/* Decorative Background 
            <div className="absolute top-0 right-0 w-40 h-40 bg-[#D4AF37]/10 
            rounded-full blur-3xl group-hover:scale-150 transition-transform duration-700">
              
            </div>*/}

            <div className="relative z-10">
              {/* Icon 
              <div className="w-20 h-20 bg-gradient-to-br from-[#D4AF37] to-[#FFD700]
               rounded-2xl flex items-center justify-center mb-6 text-4xl shadow-lg 
               transform group-hover:rotate-6 group-hover:scale-110 transition-all duration-500">
                🎯
              </div>*/}

              {/* Badge */}
              <div className="inline-block px-3 py-1 bg-[#D4AF37]/20 border
               border-[#D4AF37]/40 rounded-full mb-4">
                <span className="text-[#D4AF37] text-xs font-bold tracking-wider">
                  MISSION
                </span>
              </div>

              {/* Title & Description */}
              <h3 className="text-3xl md:text-4xl font-bold mb-4 group-hover:text-[#D4AF37]
               transition-colors">
                What We Do
              </h3>

              <p className="text-md text-gray-700 leading-relaxed">
                To bring{" "}
                <span className="text-[#D4AF37] font-semibold">
                  safe celebrations
                </span>{" "}
                to every home with world-class fireworks, excellent service, and
                trusted quality. We strive to make every festival memorable
                while prioritizing
                <span className="text-[#FF6B35] font-semibold">
                  {" "}
                  safety and sustainability
                </span>
                .
              </p>

              {/* Feature List */}
              <div className="mt-3 space-y-2">
                {[
                  "Premium Quality Products",
                  "Customer-First Service",
                  "Safety & Sustainability",
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-[#D4AF37] rounded-full"></div>
                    <span className="text-gray-700 text-sm">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Vision Card */}
          <div className="group relative bg-gradient-to-br from-white/50 to-white/10
           backdrop-blur-sm border border-gray-200 rounded-3xl p-10
            hover:border-[#FF6B35]/50 transition-all duration-500 overflow-hidden">
            {/* Decorative Background */}
            <div className="absolute top-0 left-0 w-40 h-40 bg-[#FF6B35]/10 rounded-full
             blur-3xl group-hover:scale-150 transition-transform duration-700"></div>

            <div className="relative z-10">
              {/* Icon 
              <div className="w-20 h-20 bg-gradient-to-br from-[#FF6B35] to-[#FF8C61] 
              rounded-2xl flex items-center justify-center mb-6 text-4xl shadow-lg 
              transform group-hover:rotate-6 group-hover:scale-110 transition-all duration-500">
                🚀
              </div>*/}

              {/* Badge */}
              <div className="inline-block px-3 py-1 bg-[#FF6B35]/20 border
               border-[#FF6B35]/40 rounded-full mb-4">
                <span className="text-[#FF6B35] text-xs font-bold tracking-wider">
                  VISION
                </span>
              </div>

              {/* Title & Description */}
              <h3 className="text-2xl md:text-4xl font-bold mb-4 
              group-hover:text-[#FF6B35] transition-colors ">
                Where We're Going
              </h3>

              <p className="text-md text-gray-700 leading-relaxed">
                To become{" "}
                <span className="text-[#FF6B35] font-semibold">
                  India's most reliable
                </span>{" "}
                and innovative fireworks brand known for sustainability, safety,
                and value. We envision a future where every celebration is
                <span className="text-[#D4AF37] font-semibold">
                  {" "}
                  eco-friendly and joyful
                </span>
                .
              </p>

              {/* Feature List */}
              <div className="mt-3 space-y-2">
                {[
                  "Industry Leadership",
                  "Innovation & Technology",
                  "Eco-Friendly Solutions",
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-[#FF6B35] rounded-full"></div>
                    <span className="text-gray-700 text-sm">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Values Section 
        <div className="relative bg-gray-200 backdrop-blur-sm border
         border-white/10 rounded-3xl p-8 py-5">
          <div className="text-center mb-8">
            <h3 className="text-3xl md:text-4xl font-bold mb-3">
              Our Core <span className="text-[#D4AF37]">Values</span>
            </h3>
            <p className="text-gray-300">
              Principles that guide everything we do
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { icon: <HandThumbUpIcon className="w-8 h-8" />, label: "Trust" },
              {
                icon: <ShieldCheckIcon className="w-8 h-8" />,
                label: "Safety",
              },
              { icon: <SparklesIcon className="w-8 h-8" />, label: "Quality" },
              {
                icon: <GlobeAltIcon className="w-8 h-8" />,
                label: "Sustainability",
              },
            ].map((value, idx) => (
              <div
                key={idx}
                className="text-center p-4 rounded-2xl bg-white/5
                 hover:bg-white/10 border border-white/0 hover:border-[#D4AF37]/30 
                 transition-all duration-300"
              >
                <div className="text-4xl mb-2 place-items-center text-button-yellow">
                  {value.icon}
                </div>
                <div className="font-bold text-black">{value.label}</div>
              </div>
            ))}
          </div>
        </div>*/}
      </div>
    </section>
  );
};

export default MissionVision;
