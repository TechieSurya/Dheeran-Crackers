import React, { useState, useEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import { ArrowRight, Sparkles } from "lucide-react";

import "swiper/css";
import "swiper/css/pagination";

// Assets
import img1 from "../../assets/daytime.jfif";
import img5 from "../../assets/giftbox.jfif";
import img6 from "../../assets/familypack.jfif";
import img2 from "../../assets/nighttime.jfif";
import img3 from "../../assets/kids.jfif";
import img4 from "../../assets/sparklers.jfif";

const categories = [
  { id: 1, name: "Day Time", img: img1, count: "12 Styles", desc: "Colorful day crackers" },
  { id: 2, name: "Night Time", img: img2, count: "24 Styles", desc: "Sky shots & flower pots" },
  { id: 3, name: "Kids Special", img: img3, count: "18 Styles", desc: "Safe & fun pops" },
  { id: 4, name: "Sparklers", img: img4, count: "8 Styles", desc: "Long lasting glitters" },
  { id: 5, name: "Gift Boxes", img: img5, count: "5 Styles", desc: "Curated assortments" },
  { id: 6, name: "Family Pack", img: img6, count: "3 Styles", desc: "Complete celebration" },
];

export default function Categories() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 1024);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <section className="py-16 bg-white font-body relative">
      <div className="container-custom mx-auto px-6 relative z-10">

        {/* Compact Header */}
        <div className="flex flex-col items-center text-center mb-12">
          <div className="flex items-center gap-1.5 mb-2">
            <Sparkles className="text-orange-500 w-3 h-3" />
            <span className="text-[10px] font-bold tracking-[0.25em] text-slate-400 uppercase">Collections</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 leading-tight mb-2 font-heading">
            Shop by Category
          </h2>
          <div className="w-12 h-0.5 bg-orange-500 rounded-full opacity-50"></div>
        </div>

        {/* Content */}
        {isMobile ? (
          <Swiper
            modules={[Autoplay, Pagination]}
            autoplay={{ delay: 3000, disableOnInteraction: false }}
            loop={true}
            spaceBetween={16}
            slidesPerView={1.5}
            centeredSlides={true}
            pagination={{ clickable: true, dynamicBullets: true }}
            className="pb-12 category-swiper px-2"
          >
            {categories.map((cat) => (
              <SwiperSlide key={cat.id}>
                <CategoryCard cat={cat} />
              </SwiperSlide>
            ))}
          </Swiper>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 justify-items-center">
            {categories.map((cat) => (
              <CategoryCard key={cat.id} cat={cat} />
            ))}
          </div>
        )}

        {/* Compact View All Link */}
        <div className="text-center mt-12">
          <a href="/categories" className="inline-flex items-center gap-1 text-sm font-semibold text-slate-500 hover:text-orange-600 transition-colors group">
            View All Categories <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
          </a>
        </div>

      </div>
    </section>
  );
}

// Circle Frame Card Component
const CategoryCard = ({ cat }) => (
  <div className="group cursor-pointer flex flex-col items-center text-center w-full max-w-[180px]">
    {/* Image Container - Circle */}
    <div className="relative w-32 h-32 md:w-40 md:h-40 rounded-full overflow-hidden mb-5 bg-slate-50 border-[3px] border-slate-100 transition-all duration-300 group-hover:border-orange-400 group-hover:shadow-[0_10px_25px_-5px_rgba(249,115,22,0.3)] group-hover:-translate-y-2">
      <img
        src={cat.img}
        alt={cat.name}
        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
      />

      {/* Subtle hover overlay */}
      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300"></div>
    </div>

    {/* Content */}
    <div>
      <h3 className="text-base md:text-lg font-bold text-slate-800 mb-1 group-hover:text-orange-600 transition-colors leading-snug">{cat.name}</h3>
      <p className="text-[10px] md:text-[11px] font-medium text-slate-400 uppercase tracking-wide bg-slate-50 px-2.5 py-1 rounded-full inline-block group-hover:bg-orange-50 group-hover:text-orange-600 transition-colors border border-slate-100 group-hover:border-orange-200">
        {cat.count}
      </p>
    </div>
  </div>
);
