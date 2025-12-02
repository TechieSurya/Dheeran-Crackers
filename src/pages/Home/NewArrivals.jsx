import React, { useState } from "react";
import { Star } from "lucide-react";
import image3 from '../../assets/fireworks.png';
import firecracker from '../../assets/firecracker.png';
import image6 from '../../assets/firecracker.png';

const products = [
  { id: 1, name: "Sky Shot Rockets", price: "₹999", img: image3 },
  { id: 2, name: "Kids Sparklers Pack", price: "₹599", img: firecracker },
  { id: 3, name: "King Bombs Combo", price: "₹1299", img: "/img/bomb.png" },
  { id: 4, name: "Mega Festival Box", price: "₹4999", img: "/img/giftbox.png" },
  { id: 5, name: "Night Crackers Kit", price: "₹1599", img: "/img/spark.png" },
  { id: 6, name: "Premium Rockets Set", price: "₹1999", img: "/img/rocket2.png" },
];

const NewArrivals = () => {
  /* ---------- MOBILE: 1 CARD PER SLIDE ---------- */
  const [mobileCurrent, setMobileCurrent] = useState(0);

  const mobilePrev = () => {
    setMobileCurrent((c) => (c === 0 ? products.length - 1 : c - 1));
  };

  const mobileNext = () => {
    setMobileCurrent((c) => (c === products.length - 1 ? 0 : c + 1));
  };

  /* ---------- DESKTOP: 3 CARDS VISIBLE, STEP = 1 CARD ---------- */
  const [desktopCurrent, setDesktopCurrent] = useState(0);
  const visibleDesktopCards = 3; // 3 cards shown at a time
  const maxDesktopStart =
    products.length > visibleDesktopCards
      ? products.length - visibleDesktopCards
      : 0;

  const desktopPrev = () => {
    if (maxDesktopStart === 0) return; // nothing to slide
    setDesktopCurrent((c) => (c === 0 ? maxDesktopStart : c - 1));
  };

  const desktopNext = () => {
    if (maxDesktopStart === 0) return;
    setDesktopCurrent((c) => (c === maxDesktopStart ? 0 : c + 1));
  };

  const desktopStepPercent = 100 / visibleDesktopCards; // 33.333%

  return (
    <section className="relative py-20 px-6 bg-gradient-to-br from-primary via-purple-900 to-gold overflow-hidden">
      {/* Animated Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-purple-800/30 via-pink-800/20 to-orange-800/30 animate-gradient-shift" />

      {/* Glowing Particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(30)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-yellow-300 rounded-full animate-particle-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${4 + Math.random() * 6}s`,
              boxShadow: '0 0 10px rgba(253, 224, 71, 0.8)'
            }}
          />
        ))}
      </div>

      <div className="max-w-7xl mx-auto text-center relative z-10">
        {/* Header */}
        <span className="inline-block text-sm tracking-widest text-yellow-300 
          bg-gradient-to-r from-yellow-500/20 to-orange-500/20 px-6 py-3 rounded-full font-bold
          border-2 border-yellow-500/50 shadow-lg shadow-yellow-500/30 mb-6 animate-glow">
          🆕 NEW ARRIVALS
        </span>

        <h2 className="text-5xl md:text-6xl font-extrabold text-white mb-4
        bg-gradient-to-r from-yellow-200 via-orange-300 to-yellow-200 bg-clip-text text-transparent
        drop-shadow-2xl leading-tight">
          Fresh Stock Just Arrived 🎆
        </h2>
        <p className="text-gray-300 text-xl mt-3 font-light">
          Explore the latest festive fireworks now in store!
        </p>

        {/* ================= MOBILE SLIDER (1 CARD) ================= */}
        <div className="relative mt-12 md:hidden">
          <div className="overflow-hidden">
            <div
              className="flex transition-transform duration-500"
              style={{ transform: `translateX(-${mobileCurrent * 100}%)` }}
            >
              {products.map((item) => (
                <div key={item.id} className="w-full flex-shrink-0 px-1">
                  <div
                    className="group relative bg-gradient-to-br from-slate-800 to-slate-900 p-10 rounded-2xl 
                    shadow-2xl border-2 border-yellow-500/30 hover:border-yellow-400
                    transition-all duration-300 hover:-translate-y-2 overflow-hidden"
                  >
                    {/* Card Glow Effect */}
                    <div className="absolute inset-0 bg-gradient-to-br from-yellow-500/10 to-orange-500/10 
                    opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl" />

                    <img src={item.img} alt={item.name} className="relative z-10 w-28 mx-auto mb-6 
                    group-hover:scale-110 transition-transform duration-300 drop-shadow-2xl" />

                    <h3 className="relative z-10 text-xl font-bold text-white mb-2">{item.name}</h3>

                    <div className="relative z-10 flex justify-center gap-1 text-yellow-400 my-3">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} size={18} fill="#FBBF24" />
                      ))}
                    </div>

                    <p className="relative z-10 text-yellow-400 text-2xl font-extrabold mb-5">
                      {item.price}
                    </p>

                    <button className="relative z-10 w-full py-3 rounded-xl font-bold text-slate-900
                     bg-gradient-to-r from-yellow-400 to-orange-500 hover:from-orange-500 hover:to-yellow-400
                     transition-all cursor-pointer shadow-xl hover:shadow-yellow-500/50 hover:scale-105
                     active:scale-95">
                      Buy Now
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Mobile arrows */}
          <button
            onClick={mobilePrev}
            className="absolute left-2 top-1/2 -translate-y-1/2 cursor-pointer
            bg-yellow-500 text-black w-10 h-10 rounded-full flex items-center justify-center 
            shadow-xl hover:bg-yellow-400 hover:scale-110 transition-all duration-300 font-bold"
          >
            ❮
          </button>

          <button
            onClick={mobileNext}
            className="absolute right-2 top-1/2 -translate-y-1/2 cursor-pointer
            bg-yellow-500 text-black w-10 h-10 rounded-full flex items-center justify-center 
            shadow-xl hover:bg-yellow-400 hover:scale-110 transition-all duration-300 font-bold"
          >
            ❯
          </button>

          {/* Mobile dots */}
          <div className="flex justify-center gap-2 mt-6">
            {products.map((_, i) => (
              <button
                key={i}
                onClick={() => setMobileCurrent(i)}
                className={`h-2.5 rounded-full transition-all duration-300 ${mobileCurrent === i ? "w-8 bg-yellow-400 shadow-lg shadow-yellow-400/50" : "w-2.5 bg-gray-500"
                  }`}
              />
            ))}
          </div>
        </div>

        {/* ================= DESKTOP SLIDER (3 CARDS, STEP 1) ================= */}
        <div className="relative mt-14 hidden md:block">
          <div className="overflow-hidden">
            <div
              className="flex transition-transform duration-500 mt-5"
              style={{
                transform: `translateX(-${desktopCurrent * desktopStepPercent
                  }%)`,
              }}
            >
              {products.map((item) => (
                <div
                  key={item.id}
                  className="w-full md:w-1/3 flex-shrink-0 px-4"
                >
                  <div
                    className="group relative bg-gradient-to-br from-slate-800 to-slate-900 p-10 rounded-2xl 
                    shadow-2xl border-2 border-yellow-500/30 hover:border-yellow-400
                    transition-all duration-300 hover:-translate-y-2 overflow-hidden"
                  >
                    {/* Card Glow Effect */}
                    <div className="absolute inset-0 bg-gradient-to-br from-yellow-500/10 to-orange-500/10 
                    opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl" />

                    <img src={item.img} alt={item.name} className="relative z-10 w-28 mx-auto mb-6 
                    group-hover:scale-110 transition-transform duration-300 drop-shadow-2xl" />

                    <h3 className="relative z-10 text-xl font-bold text-white mb-2">{item.name}</h3>

                    <div className="relative z-10 flex justify-center gap-1 text-yellow-400 my-3">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} size={18} fill="#FBBF24" />
                      ))}
                    </div>

                    <p className="relative z-10 text-yellow-400 text-2xl font-extrabold mb-5">
                      {item.price}
                    </p>

                    <button className="relative z-10 w-full py-3 rounded-xl font-bold text-slate-900
                     bg-gradient-to-r from-yellow-400 to-orange-500 hover:from-orange-500 hover:to-yellow-400
                     transition-all cursor-pointer shadow-xl hover:shadow-yellow-500/50 hover:scale-105
                     active:scale-95">
                      Buy Now
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Desktop arrows */}
          <button
            onClick={desktopPrev}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1/2  cursor-pointer
            bg-yellow-500 text-black w-12 h-12 rounded-full items-center justify-center shadow-2xl flex
            hover:bg-yellow-400 hover:scale-110 transition-all duration-300 font-bold"
          >
            ❮
          </button>

          <button
            onClick={desktopNext}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 cursor-pointer
            bg-yellow-500 text-black w-12 h-12 rounded-full items-center justify-center shadow-2xl flex
            hover:bg-yellow-400 hover:scale-110 transition-all duration-300 font-bold"
          >
            ❯
          </button>

          {/* Desktop dots (positions, not products) */}
          <div className="flex justify-center gap-2 mt-8">
            {Array.from({ length: maxDesktopStart + 1 }).map((_, i) => (
              <button
                key={i}
                onClick={() => setDesktopCurrent(i)}
                className={`h-3 rounded-full transition-all duration-300
                   cursor-pointer ${desktopCurrent === i ? "w-10 bg-yellow-400 shadow-lg shadow-yellow-400/50" : "w-3 bg-gray-500"
                  }`}
              />
            ))}
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes gradient-shift {
          0%, 100% { opacity: 0.3; }
          50% { opacity: 0.5; }
        }
        @keyframes particle-float {
          0%, 100% { transform: translateY(0) translateX(0); opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 1; }
          100% { transform: translateY(-100vh) translateX(${Math.random() * 100 - 50}px); opacity: 0; }
        }
        @keyframes glow {
          0%, 100% { box-shadow: 0 0 20px rgba(234, 179, 8, 0.3); }
          50% { box-shadow: 0 0 40px rgba(234, 179, 8, 0.6); }
        }
        .animate-gradient-shift { animation: gradient-shift 4s ease-in-out infinite; }
        .animate-particle-float { animation: particle-float linear infinite; }
        .animate-glow { animation: glow 2s ease-in-out infinite; }
      `}</style>
    </section>
  );
};

export default NewArrivals;
