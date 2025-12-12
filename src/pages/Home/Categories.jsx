import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

import img1 from "../../assets/daytime.jfif";
import img5 from "../../assets/giftbox.jfif";
import img6 from "../../assets/familypack.jfif";
import img2 from "../../assets/nighttime.jfif";
import img3 from "../../assets/kids.jfif";
import img4 from "../../assets/sparklers.jfif";

const categories = [
  { id: 1, name: "Day Time", img: img1 },
  { id: 2, name: "Night Time", img: img2 },
  { id: 3, name: "Kids", img: img3 },
  { id: 4, name: "Sparklers", img: img4 },
  { id: 5, name: "Gift Boxes", img: img5 },
  { id: 6, name: "Family Pack", img: img6 },
];

export default function Categories() {
  return (
    <div
      className="w-full  px-4 py-16 font-family
      bg-gradient-to-r from-orange-100 via-yellow-50 to-red-100 
       shadow-xl border border-red-200"
    >
      {/* Title Section */}
      <div className="text-center mb-8">
        <h2
          className="inline-block px-7 py-2 rounded-full text-sm font-bold 
          shadow-md border border-red-300 bg-red-100/80 
          uppercase tracking-[0.25em] text-blue-800"
        >
          Festive Crackers Collection
        </h2>

        <h3
          className="text-2xl md:text-4xl font-extrabold mt-3 py-5 
          bg-gradient-to-r from-red-600 via-red-500 to-yellow-500 
          bg-clip-text text-transparent drop-shadow-xs"
        >
          Shop by Categories
        </h3>

        <p className="text-gray-700 mt-3 text-md font-medium max-w-3xl mx-auto">
          Discover Dheeran Crackers’ colorful and safety-tested fireworks, <br />
          perfect for adding excitement and sparkle to every festive moment.
        </p>
      </div>

      {/* Slider */}
      <Swiper
        modules={[Autoplay, Pagination]}
        autoplay={{ delay: 1600 }}
        loop={true}
        slidesPerView={4}
        spaceBetween={25}
        breakpoints={{
          0: { slidesPerView: 2, pagination: { clickable: true } },
          640: { slidesPerView: 3 },
          1024: { slidesPerView: 5 },
        }}
      >
        {categories.map((cat) => (
          <SwiperSlide key={cat.id}>
            <div className="flex flex-col items-center gap-2 group">
              {/* Attractive Circle */}
              <div
                className="w-24 h-24 rounded-full bg-white/60 backdrop-blur-xl 
                border border-red-200 shadow-lg transition-all duration-300 
                group-hover:scale-110 group-hover:shadow-red-300/70 
                overflow-hidden flex items-center justify-center"
              >
                <img
                  src={cat.img}
                  alt={cat.name}
                  className="w-full h-full object-contain 
                  transition-all duration-300 group-hover:scale-110"
                />
              </div>

              {/* Name */}
              <p
                className="text-sm font-semibold text-red-700 
                group-hover:text-red-900 transition-all"
              >
                {cat.name}
              </p>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
