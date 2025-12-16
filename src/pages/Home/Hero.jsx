import React, { useState, useEffect } from "react";
import { db } from "../../firebaseConfig";
import { collection, onSnapshot, query, orderBy } from "firebase/firestore";
import { useNavigate } from "react-router-dom";

const Hero = () => {
  const [slides, setSlides] = useState([]);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  const navigate = useNavigate();

  const goToProducts = () => {
    navigate("/products");
    window.scrollTo(0, 0); // 🔥 instant top (no visible scroll)
  };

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
    return <div className="text-center p-20 text-white">Loading...</div>;

  return (
    <div
      className="relative w-full h-[95vh] overflow-hidden bg-gradient-to-br
       from-slate-900 to-black font-family"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Floating Stars */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-white rounded-full animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${3 + Math.random() * 4}s`,
            }}
          />
        ))}
      </div>

      {/* Slides */}
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute w-full h-full flex items-center justify-center transition-all duration-[1200ms] bg-cover bg-center ${
            index === currentSlide
              ? "opacity-100 z-20 scale-100"
              : "opacity-0 z-0 scale-105"
          }`}
          style={{
            backgroundImage: `url(${slide.imageUrl})`,
          }}
        >
          {/* Animated Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-br from-black/60 via-blue-900/60 to-black/80 animate-gradient-shift"></div>

          {/* TEXT CONTENT */}
          <div
            className={`relative text-center text-white max-w-[900px] px-6 z-30 transition-all duration-700 ${
              index === currentSlide
                ? "translate-y-0 opacity-100"
                : "translate-y-10 opacity-0"
            }`}
          >
            <h1 className="text-[clamp(2.5rem,6vw,5rem)] font-extrabold mb-6 bg-gradient-to-r from-white via-blue-200 to-white bg-clip-text text-transparent drop-shadow-2xl leading-tight animate-slide-up">
              {slide.title}
            </h1>

            <p className="text-[clamp(1.1rem,2.5vw,1.5rem)] mb-10 font-light tracking-wide drop-shadow-lg animate-slide-up-delay">
              {slide.subTitle}
            </p>

            <div className="flex gap-5 justify-center flex-wrap animate-fade-in-delay">
      
      {/* SHOP NOW */}
      <button
        onClick={goToProducts}
        className="group relative px-10 py-2 bg-gradient-to-r from-red-600 to-red-700
        text-white font-bold text-lg rounded-full overflow-hidden shadow-2xl
        hover:shadow-red-500/50 transition-all duration-300 hover:scale-105
        active:scale-95 cursor-pointer"
      >
        <span className="relative z-10">Shop Now</span>
        <div
          className="absolute inset-0 bg-gradient-to-r from-red-700
          to-red-600 opacity-0 group-hover:opacity-100
          transition-opacity duration-300"
        />
      </button>

      {/* EXPLORE MORE */}
      <button
        onClick={goToProducts}
        className="group relative px-10 py-2 border-2 border-white/80
        text-white font-bold text-lg rounded-full backdrop-blur-sm bg-white/10
        hover:bg-white hover:text-gray-900 transition-all duration-300
        hover:scale-105 active:scale-95 cursor-pointer shadow-xl"
      >
        Explore More
      </button>

    </div>
          </div>
        </div>
      ))}

      {/* DOTS */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex gap-3 z-50 bg-black/30 backdrop-blur-md px-6 py-3 rounded-full border border-white/20">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`h-3 rounded-full transition-all duration-300 cursor-pointer ${
              index === currentSlide
                ? "w-10 bg-gradient-to-r from-orange-400 to-red-500 shadow-lg cursor-pointer shadow-orange-500/50"
                : "w-3 bg-white/50 hover:bg-white/80"
            }`}
          />
        ))}
      </div>

      {/* Animations */}
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0) translateX(0); opacity: 0; }
          50% { opacity: 1; }
          100% { transform: translateY(-100vh) translateX(20px); }
        }
        @keyframes gradient-shift {
          0%, 100% { opacity: 0.8; }
          50% { opacity: 0.6; }
        }
        @keyframes slide-up {
          from { transform: translateY(30px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
        .animate-float { animation: float linear infinite; }
        .animate-gradient-shift { animation: gradient-shift 3s ease-in-out infinite; }
        .animate-slide-up { animation: slide-up 0.8s ease-out forwards; }
        .animate-slide-up-delay { animation: slide-up 0.8s ease-out 0.2s forwards; opacity: 0; }
        .animate-fade-in-delay { animation: slide-up 0.8s ease-out 0.4s forwards; opacity: 0; }
      `}</style>
    </div>
  );
};

export default Hero;
