import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import { ArrowRight } from "lucide-react";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

import img1 from "../../assets/daytime.jfif";
import img5 from "../../assets/giftbox.jfif";
import img6 from "../../assets/familypack.jfif";
import img2 from "../../assets/nighttime.jfif";
import img3 from "../../assets/kids.jfif";
import img4 from "../../assets/sparklers.jfif";

const categories = [
  { id: 1, name: "Day Time", img: img1, count: "12 Items" },
  { id: 2, name: "Night Time", img: img2, count: "24 Items" },
  { id: 3, name: "Kids Special", img: img3, count: "18 Items" },
  { id: 4, name: "Sparklers", img: img4, count: "8 Items" },
  { id: 5, name: "Gift Boxes", img: img5, count: "5 Items" },
  { id: 6, name: "Family Pack", img: img6, count: "3 Items" },
];

export default function Categories() {
  return (
    <section className="py-20 bg-white font-body relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-orange-600/10 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="container-custom mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div>
            <span className="text-orange-500 font-bold tracking-wider uppercase text-sm mb-2 block">Our Collections</span>
            <h2 className="text-4xl md:text-5xl font-bold text-black font-heading">
              Shop by <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-red-500">category</span>
            </h2>
          </div>
          <button className="hidden md:flex items-center gap-2 text-black hover:text-orange-400 transition-colors group">
            View All Categories <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
          </button>
        </div>

        <Swiper
          modules={[Autoplay, Pagination, Navigation]}
          autoplay={{ delay: 2500, disableOnInteraction: false }}
          loop={true}
          spaceBetween={30}
          slidesPerView={1}
          breakpoints={{
            640: { slidesPerView: 2 },
            768: { slidesPerView: 3 },
            1024: { slidesPerView: 4 },
          }}
          pagination={{ clickable: true, dynamicBullets: true }}
          className="pb-12 "
        >
          {categories.map((cat) => (
            <SwiperSlide key={cat.id}>
              <div className="group relative h-[380px] rounded-3xl overflow-hidden cursor-pointer
              mb-10">
                {/* Image */}
                <img
                  src={cat.img}
                  alt={cat.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />

                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-80 transition-opacity duration-300"></div>

                {/* Content */}
                <div className="absolute bottom-0 left-0 w-full p-6 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  <h3 className="text-2xl font-bold text-white mb-1 font-heading">{cat.name}</h3>
                  <p className="text-gray-300 text-sm mb-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">{cat.count}</p>

                  <div className="w-10 h-10 rounded-full bg-orange-500 flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-all duration-300 delay-200 hover:bg-orange-600 hover:scale-110">
                    <ArrowRight size={20} />
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
