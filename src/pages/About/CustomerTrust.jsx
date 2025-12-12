import React, { useState, useEffect, useRef } from "react";
import {
  UserGroupIcon,
  TrophyIcon,
  StarIcon,
  ShieldCheckIcon,
} from "@heroicons/react/24/solid";

const CustomerTrust = () => {
  const stats = [
    {
      number: "10000",
      suffix: "+",
      label: "Happy Customers",
      icon: <UserGroupIcon className="w-8 h-8" />,
      color: "from-blue-500 to-cyan-500",
    },
    {
      number: "5",
      suffix: "+",
      label: "Years Experience",
      icon: <TrophyIcon className="w-8 h-8" />,
      color: "from-purple-500 to-pink-500",
    },
    {
      number: "4.9",
      suffix: " ★",
      label: "Average Rating",
      icon: <StarIcon className="w-8 h-8" />,
      color: "from-yellow-500 to-orange-500",
    },
    {
      number: "100",
      suffix: "%",
      label: "Safety Certified",
      icon: <ShieldCheckIcon className="w-8 h-8" />,
      color: "from-green-500 to-emerald-500",
    },
  ];

  const [counters, setCounters] = useState(stats.map(() => 0));
  const [hasAnimated, setHasAnimated] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true);

          stats.forEach((stat, index) => {
            const target = parseFloat(stat.number);
            const duration = 2000;
            const steps = 60;
            const increment = target / steps;
            let current = 0;

            const timer = setInterval(() => {
              current += increment;
              if (current >= target) {
                current = target;
                clearInterval(timer);
              }
              setCounters((prev) => {
                const newCounters = [...prev];
                newCounters[index] = current;
                return newCounters;
              });
            }, duration / steps);
          });
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, [hasAnimated]);

  return (
    <section
      ref={sectionRef}
      className="relative py-20 px-6 bg-blue-50 text-[#1A1A3D]
     overflow-hidden font-family"
    >
      {/* Background Decoration 
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: 'linear-gradient(45deg, #D4AF37 25%, transparent 25%, transparent 75%, #D4AF37 75%, #D4AF37), linear-gradient(45deg, #D4AF37 25%, transparent 25%, transparent 75%, #D4AF37 75%, #D4AF37)',
          backgroundSize: '60px 60px',
          backgroundPosition: '0 0, 30px 30px'
        }}></div>
      </div>*/}

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-block px-4 py-2 bg-[#D4AF37]/10 border
           border-[#D4AF37]/30 rounded-full mb-4">
            <span className="text-[#D4AF37] text-sm font-semibold tracking-wider">
              TRUSTED BY THOUSANDS
            </span>
          </div>

          <h2 className="text-2xl md:text-4xl  font-extrabold mb-4  drop-shadow-xs">
            Numbers That{" "}
            <span className="bg-gradient-to-r from-red-600 via-red-500 to-yellow-500 
          bg-clip-text text-transparent drop-shadow-xs">
              Speak
            </span>
          </h2>

          <p className="text-md text-gray-700 max-w-2xl mx-auto">
            Building trust through quality, safety, and customer satisfaction
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4
         gap-6 md:gap-8 mb-10">
          {stats.map((item, index) => (
            <div
              key={index}
              className="group relative bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl
               transition-all duration-500 border-2 border-gray-100 hover:border-transparent
                overflow-hidden"
            >
              {/* Animated Gradient Background */}
              <div
                className={`absolute inset-0 bg-gradient-to-br ${item.color} 
                opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
              ></div>

              <div className="relative z-10">
                <div className="flex gap-5">
                {/* Icon */}
                <div
                  className="text-5xl mb-4 transform group-hover:scale-125 
                transition-transform duration-500 text-orange-400 hover:text-white"
                >
                  {item.icon}
                </div>

                {/* Number */}
                <h4
                  className="text-2xl md:text-3xl font-extrabold mb-2
                 group-hover:text-white transition-colors"
                >
                  {index === 2
                    ? counters[index].toFixed(1)
                    : Math.floor(counters[index]).toLocaleString()}
                  <span className="text-[#D4AF37] group-hover:text-white">
                    {item.suffix}
                  </span>
                </h4></div>

                {/* Label */}
                <p
                  className="font-semibold text-gray-700 ml-10
                group-hover:text-white/90 transition-colors"
                >
                  {item.label}
                </p>
              </div>

              {/* Corner Decoration */}
              <div className="absolute bottom-0 right-0 w-16 h-16 bg-[#D4AF37]/10
               rounded-tl-full"></div>
            </div>
          ))}
        </div>

        {/* Testimonial Section 
        <div
          className="relative bg-white rounded-3xl p-10 md:p-16 text-white
           shadow-2xl overflow-hidden"
        >
          
          <div className="absolute top-0 left-0 w-40 h-40 bg-[#D4AF37]/10 
          rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-0 w-60 h-60 bg-[#FF6B35]/10 
          rounded-full blur-3xl"></div>

          <div className="relative z-10 text-center">
            <div className="text-6xl mb-6">💬</div>

            <h3 className="text-3xl md:text-4xl font-bold mb-6 text-black">
              What Our <span className="text-[#D4AF37]">Customers Say</span>
            </h3>

            <div className="max-w-3xl mx-auto">
              <blockquote className="text-xl md:text-2xl italic text-gray-200 
              leading-relaxed mb-6">
                "Best quality crackers at the best prices! The team ensured safe
                delivery and the products were fresh. Our Diwali celebration was
                absolutely amazing. Highly recommended!"
              </blockquote>

              <div className="flex items-center justify-center gap-4">
                <div className="w-12 h-12 bg-gradient-to-br from-[#D4AF37] 
                to-[#FFD700] rounded-full flex items-center justify-center text-2xl">
                  👤
                </div>
                <div className="text-left">
                  <div className="font-bold text-lg">Rajesh Kumar</div>
                  <div className="text-gray-400 text-sm">Verified Customer</div>
                </div>
              </div>

              
              <div className="flex justify-center gap-1 mt-6 text-2xl">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-[#FFD700]">
                    ⭐
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>*/}
      </div>
    </section>
  );
};

export default CustomerTrust;
