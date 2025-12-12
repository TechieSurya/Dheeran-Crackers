import React, { useEffect, useRef, useState, useMemo } from "react";
import {
  Star,
  ChevronLeft,
  ChevronRight,
  MapPin,
  CheckCircle2,
  MessageCircle,
} from "lucide-react";

const testimonials = [
  {
    name: "Priya",
    location: "Chennai",
    message:
      "Amazing quality crackers! Delivery was on time and packaging was excellent. Will order again.",
  },
  {
    name: "Rahul",
    location: "Coimbatore",
    message: "Kids-safe options helped us choose easily. Super fast delivery!",
  },
  {
    name: "Karthik",
    location: "Madurai",
    message: "Value-for-money combo packs. Highly recommended.",
  },
  {
    name: "Sneha",
    location: "Trichy",
    message: "Packaging was neat & safe. Very satisfied!",
  },
  {
    name: "Vijay",
    location: "Bengaluru",
    message: "Fresh items, no damage, quick delivery. Loved it!",
  },
  {
    name: "Anitha",
    location: "Salem",
    message: "Easy-to-use website. Payment smooth. Reordering soon.",
  },
];

// Helper component for the testimonial card
const TestimonialCard = ({ t, isPlaceholder = false }) => (
  <div
    className={`bg-white rounded-3xl border border-gray-200 shadow
       p-5 h-full flex flex-col ${
      isPlaceholder ? "opacity-100" : ""
    }`}
  >
    <div className="flex items-center gap-3 mb-3">
      {/* Dynamic Avatar Placeholder */}
      <div className="h-12 w-12 bg-slate-200 rounded-full flex items-center 
      justify-center text-xl font-bold text-[#C02424]">
        {t.name.charAt(0)}
      </div>
      <div>
        <h3 className="font-semibold text-slate-900">{t.name}</h3>
        <p className="flex items-center gap-1 text-xs text-slate-500">
          <MapPin className="w-3 h-3" /> {t.location}
        </p>
      </div>
    </div>

    <div className="flex gap-1 mb-3">
      {Array.from({ length: 5 }).map((_, s) => (
        <Star key={s} className="w-4 h-4 text-yellow-400 fill-yellow-400" />
      ))}
    </div>

    <p className="text-sm text-slate-700 flex-1 leading-relaxed">
      “{t.message}”
    </p>

    <div className="mt-4">
      <span className="inline-flex items-center gap-2 bg-[#DBF6DF] 
      text-[#167C3C] px-3 py-1 rounded-full text-xs">
        <CheckCircle2 className="w-4 h-4" /> Verified Purchase
      </span>
    </div>
  </div>
);

export default function TestimonialSlider() {
  const trackRef = useRef(null);
  const autoplayRef = useRef(null);

  const [index, setIndex] = useState(0);
  const [slideWidth, setSlideWidth] = useState(0);
  const [visible, setVisible] = useState(3);
  const [isTransitioning, setIsTransitioning] = useState(true); // Control CSS transition

  const originalLength = testimonials.length;
  // Maximum number of duplicated slides needed is equal to the number of visible slides
  const paddedTestimonials = useMemo(() => {
    return [...testimonials, ...testimonials.slice(0, visible)];
  }, [visible]);

  // 1. Compute visible slides based on window width (Corrected for mobile/tablet/desktop)
  useEffect(() => {
    function updateVisible() {
      const w = window.innerWidth;
      if (w < 640) setVisible(1);
      else if (w < 1024) setVisible(2);
      else setVisible(3);
    }
    updateVisible();
    window.addEventListener("resize", updateVisible);
    return () => window.removeEventListener("resize", updateVisible);
  }, []);

  // 2. Measure one slide width
  useEffect(() => {
    function measure() {
      if (!trackRef.current) return;
      // Use the first child element of the track (which has the responsive width applied)
      const slideEl = trackRef.current.querySelector(".slide");
      if (!slideEl) return;
      // Get the width including padding/margin using offsetWidth
      setSlideWidth(slideEl.offsetWidth);
    }
    measure();
    // Measure on resize and after initial layout
    window.addEventListener("resize", measure);
    const t = setTimeout(measure, 50);
    return () => {
      window.removeEventListener("resize", measure);
      clearTimeout(t);
    };
  }, [visible]);

  // 3. Autoplay logic (Simplified)
  useEffect(() => {
    clearInterval(autoplayRef.current);
    autoplayRef.current = setInterval(() => {
      // We allow the index to go up to the length of the padded array - 1
      setIndex((prev) => prev + 1);
    }, 3000);
    return () => clearInterval(autoplayRef.current);
  }, [visible]);

  // 4. Infinite Loop Jump Logic (The core fix)
  useEffect(() => {
    if (index >= originalLength) {
      // If we are on a duplicated slide, wait for the transition to finish
      // then instantly jump back to the corresponding original slide (index 0)
      const timeout = setTimeout(() => {
        setIsTransitioning(false); // Disable transition for instant jump
        setIndex(index % originalLength); // Jump back to 0
      }, 700); // 700ms matches the CSS transition duration

      return () => clearTimeout(timeout);
    } else {
      // Ensure transition is ON for normal movement
      setIsTransitioning(true);
    }
  }, [index, originalLength]);

  // Handlers
  const prev = () => {
    // If at the real start (index 0), jump to the start of the duplicated section (originalLength)
    // and then transition to the slide before the last one (originalLength - 1).
    if (index === 0) {
      setIsTransitioning(false); // Disable transition for instant jump to the "end"
      setIndex(originalLength);
      setTimeout(() => {
        setIsTransitioning(true); // Re-enable transition
        setIndex(originalLength - 1);
      }, 10);
    } else {
      setIndex((prevIndex) => prevIndex - 1);
    }
    resetAutoplay();
  };

  const next = () => {
    setIndex((prevIndex) => prevIndex + 1);
    resetAutoplay();
  };

  const goTo = (i) => {
    setIsTransitioning(true);
    setIndex(i);
    resetAutoplay();
  };

  function resetAutoplay() {
    clearInterval(autoplayRef.current);
    autoplayRef.current = setInterval(() => {
      setIndex((prev) => prev + 1);
    }, 3000);
  }

  // Final calculation for transform value in px
  const transformX = -(index * slideWidth);

  return (
    <section className="bg-[#E7F5F6] py-16 px-4 relative font-family">
       {/* Soft floating icons */}
      <div className="absolute top-10 left-10 text-6xl opacity-10 animate-float">💬</div>
      <div className="absolute bottom-10 right-10 text-6xl opacity-10 
      animate-float" style={{ animationDelay: "2s" }}>⭐</div>
      <div className="max-w-6xl mx-auto">
        {/* header */}
        <div className="text-center mb-6">
          <div
            className="inline-flex gap-2 px-6 py-2 rounded-full text-sm font-bold mb-4 
            shadow-sm border border-red-300 bg-red-100 uppercase tracking-[0.25em]
            text-blue-800 "
          >
            <MessageCircle className="w-4 h-4 text-[#A13A20]" /> Customer Review
          </div>
          <h2 className="text-2xl md:text-4xl py-2 font-extrabold tracking-tight
              bg-gradient-to-r from-red-600 via-red-500 to-yellow-500
              bg-clip-text text-transparent drop-shadow-md">
            What Our Customers Say
          </h2>
          <p className="text-gray-700 mt-3 text-md font-medium mx-auto max-w-2xl">
            Trusted by thousands across India for our quality, safety, and festive experience.
  See what our happy customers have to say about their celebrations with us.
          </p>
        </div>

        {/* nav buttons (right) */}
        <div className="flex justify-end gap-3 mb-3 pr-3">
          <button
            onClick={prev}
            className="w-9 h-9 flex items-center justify-center rounded-full 
            bg-white border border-gray-100 shadow hover:bg-slate-100"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            onClick={next}
            className="w-9 h-9 flex items-center justify-center rounded-full
             bg-white shadow hover:bg-slate-100 border border-gray-100"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* slider viewport */}
        <div className="overflow-hidden">
          <div
            ref={trackRef}
            className={`flex items-stretch ${
              isTransitioning
                ? "transition-transform duration-700 ease-in-out"
                : ""
            }`}
            style={{
              transform: `translateX(${transformX}px)`,
            }}
          >
            {paddedTestimonials.map((t, i) => (
              <div
                key={i}
                className="slide px-2"
                // set width: parentWidth / visible
                style={{ flex: `0 0 ${100 / visible}%` }}
              >
                <TestimonialCard t={t} isPlaceholder={i >= originalLength} />
              </div>
            ))}
          </div>
        </div>

        {/* dots (only for original items) */}
        <div className="flex justify-center mt-4 gap-2">
          {testimonials.map((_, i) => {
            // Determine which dot should be active, even when index is on a duplicated slide
            const activeIndex = index % originalLength;

            return (
              <button
                key={i}
                onClick={() => goTo(i)}
                className={`h-2 w-2 rounded-full transition-colors ${
                  i === activeIndex ? "bg-[#C02424]" : "bg-[#F3B6B6]"
                }`}
                aria-label={`Go to slide ${i + 1}`}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
