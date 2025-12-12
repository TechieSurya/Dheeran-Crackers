import React from "react";
import { CheckCircle, FlaskRound, Package, ShieldCheck } from "lucide-react";

const QualitySafety = () => {
  const safetyFeatures = [
    {
      icon: <CheckCircle />,
      title: "PESO Approved",
      desc: "All products are officially certified and comply with Indian safety standards",
      color: "from-green-500 to-emerald-600",
    },
    {
      icon: <FlaskRound />,
      title: "Lab Tested",
      desc: "Rigorous testing for controlled ignition, minimal smoke, and optimal performance",
      color: "from-blue-500 to-cyan-600",
    },
    {
      icon: <Package />,
      title: "Premium Packaging",
      desc: "Moisture-resistant packaging to maintain freshness and prevent damage",
      color: "from-purple-500 to-pink-600",
    },
    {
      icon: <ShieldCheck />,
      title: "Quality Assurance",
      desc: "Strict quality control at every stage from manufacturing to delivery",
      color: "from-orange-500 to-red-600",
    },
  ];

  return (
    <section className="relative py-10 px-6 bg-white text-[#1A1A3D] 
    font-family overflow-hidden">
      {/* Background Image with Overlay
      <div className="absolute inset-0 opacity-5">
        <img
          src="https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=1400&q=80"
          alt="Quality Background"
          className="w-full h-full object-cover"
        />
      </div> */}

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-block px-4 py-2 bg-[#D4AF37]/10 border
           border-[#D4AF37]/30 rounded-full mb-4">
            <span className="text-blue-800 text-sm font-semibold tracking-wider">
              QUALITY & SAFETY
            </span>
          </div>

          <h2 className="text-2xl md:text-4xl font-extrabold mb-3">
            Your <span className="text-[#D4AF37]">Safety</span> is Our
            <br />
             <span className=" bg-gradient-to-r from-red-600 via-red-500 to-yellow-500 
          bg-clip-text text-transparent drop-shadow-xs"> Top Priority</span>
            
          </h2>

          <p className="text-md text-gray-700 max-w-xl mx-auto leading-relaxed">
            We follow the highest safety standards to ensure every celebration <br />
            is filled with joy, not worry.
          </p>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10 px-10">
          {safetyFeatures.map((feature, idx) => (
            <div
              key={idx}
              className="group relative bg-white rounded-3xl p-8 shadow-lg 
              hover:shadow-2xl transition-all duration-500 border border-gray-100
               hover:border-[#D4AF37]/30 overflow-hidden"
            >
              {/* Gradient Background on Hover */}
              <div
                className={`absolute inset-0 bg-gradient-to-br ${feature.color}
                 opacity-0 group-hover:opacity-5 transition-opacity duration-500`}
              ></div>

              <div className="relative z-10">
                {/* Icon */}
                <div className="text-5xl mb-4 transform group-hover:scale-110 
                group-hover:rotate-6 transition-transform duration-500">
                  {feature.icon}
                </div>

                {/* Title */}
                <h3 className="text-lg font-bold mb-3 text-[#1A1A3D] 
                group-hover:text-[#D4AF37] transition-colors">
                  {feature.title}
                </h3>

                {/* Description */}
                <p className="text-gray-600 leading-relaxed text-sm">{feature.desc}</p>
              </div>

              {/* Decorative Corner */}
              <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br
               from-[#D4AF37]/10 to-transparent rounded-bl-full opacity-0 
               group-hover:opacity-100 transition-opacity"></div>
            </div>
          ))}
        </div>

        {/* Bottom Banner */}
        <div className="relative bg-[#e7f5f6] rounded-3xl p-12 text-center overflow-hidden shadow-2xl">
          {/* Animated Background */}
          <div className="absolute inset-0 opacity-10">
            {[...Array(15)].map((_, i) => (
              <div
                key={i}
                className="absolute w-2 h-2 bg-[#D4AF37] rounded-full animate-pulse"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                  animationDelay: `${Math.random() * 3}s`,
                  animationDuration: `${2 + Math.random() * 2}s`,
                }}
              />
            ))}
          </div>

          <div className="relative z-10">
            <h3 className="text-2xl md:text-4xl font-bold text-black mb-4 drop-shadow-xs" >
               Safety First,{" "}
              <span className="bg-gradient-to-r from-red-600 via-red-500 to-yellow-500 
          bg-clip-text text-transparent drop-shadow-xs">Joy Always</span>
            </h3>
            <p className="text-md text-gray-700 max-w-xl mx-auto">
              Every product undergoes rigorous testing and quality checks before
              reaching your hands.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default QualitySafety;
