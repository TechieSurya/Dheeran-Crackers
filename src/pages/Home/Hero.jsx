import React, { useState, useEffect } from "react";
import { db } from "../../firebaseConfig";
import { collection, onSnapshot, query, orderBy } from "firebase/firestore";
import { useNavigate } from "react-router-dom";
import { ChevronDown, ArrowRight } from "lucide-react";

const Hero = () => {
  const [slides, setSlides] = useState([]);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [scrollY, setScrollY] = useState(0);

  const navigate = useNavigate();

  const goToProducts = () => {
    navigate("/products");
    window.scrollTo(0, 0);
  };

  // Parallax Effect
  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Fetch sliders from Firebase
  useEffect(() => {
    const q = query(collection(db, "Sliders"), orderBy("createdAt", "desc"));
    const unsub = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map((d) => ({ id: d.id, ...d.data() }));
      setSlides(data);
    });
    return () => unsub();
  }, []);

  // Auto-slide
  useEffect(() => {
    if (slides.length === 0) return;

    const timer = setInterval(() => {
      if (!isHovered) {
        setCurrentSlide((prev) => (prev + 1) % slides.length);
      }
    }, 5000);

    return () => clearInterval(timer);
  }, [slides, isHovered]);

  if (slides.length === 0)
    return (
      <div
        className="h-screen w-full flex items-center justify-center bg-white
      font-family"
      >
        <div
          className="w-16 h-16 border-4 border-red-600 border-t-transparent 
        rounded-full animate-spin"
        ></div>
      </div>
    );

  return (
    <div
      className="relative w-full h-screen overflow-hidden bg-white "
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Slides */}
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            index === currentSlide ? "opacity-100 z-10" : "opacity-0 z-0"
          }`}
        >
          {/* Background Image with Parallax & Light Overlay */}
          <div className="absolute inset-0 bg-white/20 z-10"></div>

          <div
            className="absolute inset-0 bg-cover bg-center transition-transform duration-[8000ms] "
            style={{
              backgroundImage: `url(${slide.imageUrl})`,
              transform: `scale(${
                index === currentSlide ? 1.1 : 1
              }) translateY(${scrollY * 0.5}px)`,
            }}
          />

          {/* Light Overlay Gradient */}
          <div
            className="absolute inset-0 bg-gradient-to-r from-white/95 
          via-white/70 to-transparent z-10"
          ></div>

          {/* Content */}
          <div className="absolute inset-0 flex items-center container-custom mx-auto z-20">
            <div
              className={`max-w-2xl px-6 text-slate-800 transition-all
             duration-1000 transform ${
               index === currentSlide
                 ? "translate-x-0 opacity-100"
                 : "-translate-x-10 opacity-0"
             }`}
            >
              <span className="inline-block px-4 py-1 mb-6 border border-blue-900/30 rounded-full text-blue-900 text-sm font-bold tracking-wider uppercase bg-white/80 backdrop-blur-sm shadow-sm">
                Premium Collection
              </span>

              <h1 className="text-5xl md:text-7xl font-bold font-heading mb-6 leading-tight text-blue-950 drop-shadow-sm">
                {slide.title}
              </h1>

              <p className="text-xl md:text-xl text-slate-600 mb-6 font-medium leading-relaxed max-w-xl">
                {slide.subTitle}
              </p>

              <p className="text-base md:text-lg text-slate-500 mb-10 leading-relaxed max-w-xl">
                {slide.desc}
              </p>

              <div className="flex gap-4 flex-wrap">
                <button
                  onClick={goToProducts}
                  className="px-8 py-4 bg-red-600 text-white rounded-full font-bold text-lg shadow-lg shadow-red-600/20 hover:bg-red-700 transform hover:-translate-y-1 transition-all duration-300 flex items-center gap-2 group"
                >
                  Shop Now
                  <ArrowRight
                    size={20}
                    className="group-hover:translate-x-1 transition-transform"
                  />
                </button>

                <button
                  onClick={goToProducts}
                  className="px-8 py-4 border-2 border-blue-900 bg-transparent rounded-full font-bold text-lg text-blue-900 hover:bg-blue-900 hover:text-white transition-all duration-300"
                >
                  View Collection
                </button>
              </div>
            </div>
          </div>
        </div>
      ))}

      {/* Slide Indicators */}
      <div className="absolute bottom-12 right-12 z-30 flex gap-3">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`transition-all duration-300 rounded-full shadow-sm ${
              index === currentSlide
                ? "w-8 h-2 bg-red-600"
                : "w-2 h-2 bg-slate-300 hover:bg-slate-400"
            }`}
          />
        ))}
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30 animate-bounce text-blue-900/50">
        <ChevronDown size={32} />
      </div>
    </div>
  );
};

export default Hero;
