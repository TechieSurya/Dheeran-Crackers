// src/components/AboutTestimonial.jsx
import React, { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const testimonials = [
  {
    name: "Rajesh Kumar",
    role: "Verified Customer",
    message:
      "Best quality crackers at the best prices! The team ensured safe delivery and the products were fresh. Our Diwali celebration was absolutely amazing. Highly recommended!",
    rating: 5,
  },
  {
    name: "Priya Sharma",
    role: "Regular Buyer",
    message:
      "Very professional service and super safe packing. I’ve been buying every year and they never disappoint. Prices are also very reasonable.",
    rating: 5,
  },
  {
    name: "Mohammed Ali",
    role: "First-time Customer",
    message:
      "Was a bit nervous ordering crackers online, but everything was smooth. On-time delivery, no damage, and great variety of items!",
    rating: 4.5,
  },
];

const AboutTestimonial = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const total = testimonials.length;

  // Auto slide
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % total);
    }, 5000); // 5 seconds

    return () => clearInterval(timer);
  }, [total]);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + total) % total);
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % total);
  };

  const active = testimonials[currentIndex];

  return (
    <section className="py-5 px-4 font-family">
      <div className="max-w-5xl mx-auto relative">
        {/* Slider Arrows */}
        <button
          onClick={handlePrev}
          className="hidden md:flex absolute -left-4 md:-left-10 top-1/2 
          -translate-y-1/2 z-20 w-10 h-10 rounded-full border border-white/20
           bg-black/40 backdrop-blur flex items-center justify-center
            hover:bg-red-800 transition"
        >
          <ChevronLeft className="w-5 h-5 text-white" />
        </button>

        <button
          onClick={handleNext}
          className="hidden md:flex absolute -right-4 md:-right-10 top-1/2 
          -translate-y-1/2 z-20 w-10 h-10 rounded-full border border-white/20
           bg-black/40 backdrop-blur flex items-center justify-center
            hover:bg-red-800  transition"
        >
          <ChevronRight className="w-5 h-5 text-white" />
        </button>

        {/* Testimonial Card */}
        <div
          className="relative 
           p-10 md:p-10 text-white
           overflow-hidden h-130"
        >
          {/* Decorative Elements
          <div
            className="absolute top-0 left-0 w-40 h-40 bg-[#D4AF37]/10 
          rounded-full blur-3xl"
          ></div>
          <div
            className="absolute bottom-0 right-0 w-60 h-60 bg-[#FF6B35]/10 
          rounded-full blur-3xl"
          ></div> */}

          <div className="relative z-10 text-center">
            <div className="text-6xl mb-6 text-[#D4AF37]">💬</div>

            <h3 className="text-2xl md:text-4xl font-bold mb-2
            bg-gradient-to-r from-red-600 via-red-500 to-yellow-500 
          bg-clip-text text-transparent drop-shadow-xs">
              What Our Customers Say
            </h3>

            <div className="max-w-3xl mx-auto">
              <blockquote
                className="text-md md:text-lg italic text-gray-700 
              leading-relaxed mb-6"
              >
                “{active.message}”
              </blockquote>

              <div className="flex items-center justify-center gap-4">
                <div
                  className="w-12 h-12 bg-gradient-to-br from-[#D4AF37] 
                to-[#FFD700] rounded-full flex items-center justify-center text-2xl"
                >
                  👤
                </div>
                <div className="text-left">
                  <div className="font-bold text-lg text-black">
                    {active.name}
                  </div>
                  <div className="text-gray-500 text-sm">{active.role}</div>
                </div>
              </div>

              {/* Star Rating */}
              <div className="flex justify-center gap-1 mt-6 text-2xl">
                {Array.from({ length: active.rating }).map((_, i) => (
                  <span key={i} className="text-[#FFD700]">
                    ⭐
                  </span>
                ))}
              </div>

              {/* Slider Dots */}
              <div className="flex justify-center gap-2 mt-6">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentIndex(index)}
                    className={`h-2 w-2 rounded-full transition-all ${
                      index === currentIndex
                        ? "w-6 bg-[#D4AF37]"
                        : "bg-gray-300"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Arrows */}
        <div className="flex md:hidden justify-center gap-4 mt-6">
          <button
            onClick={handlePrev}
            className="w-10 h-10 rounded-full border border-white/20 bg-white/10 backdrop-blur flex items-center justify-center"
          >
            <ChevronLeft className="w-5 h-5 text-white" />
          </button>
          <button
            onClick={handleNext}
            className="w-10 h-10 rounded-full border border-white/20 bg-white/10 backdrop-blur flex items-center justify-center"
          >
            <ChevronRight className="w-5 h-5 text-white" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default AboutTestimonial;
