import React from "react";
import { Star } from "lucide-react";

import image1 from "../../assets/kids.jfif";
import image2 from "../../assets/card2.jpg";
import image3 from "../../assets/skyshot.jfif";
import image4 from "../../assets/crackers.jfif";

const newArrivals = [
  {
    id: 1,
    title: "Kids Sparkler Pack",
    subtitle: "Low-smoke, kids-safe sparklers",
    price: 199,
    mrp: 299,
    rating: 4.6,
    image: image1,
    tag: "Kids-safe",
  },
  {
    id: 2,
    title: "Color Fountain Set",
    subtitle: "Vibrant multi-color flower pots",
    price: 349,
    mrp: 449,
    rating: 4.8,
    image: image2,
    tag: "Indoor-safe",
  },
  {
    id: 3,
    title: "Mini Sky Shots",
    subtitle: "Perfect for terrace celebrations",
    price: 499,
    mrp: 649,
    rating: 4.7,
    image: image3,
    tag: "Outdoor",
  },
  {
    id: 4,
    title: "Family Starter Combo",
    subtitle: "Mix of must-have crackers",
    price: 899,
    mrp: 1199,
    rating: 4.9,
    image: image4,
    tag: "Combo Pack",
  },
];

export default function NewArrivals() {
  return (
    <section className="w-full px-4 sm:px-6 lg:px-8 py-12 bg-white font-family">
      <div className="max-w-6xl mx-auto">
        {/* ====== Heading Section ====== */}
        <div className="text-center mb-10 relative">
          {/* Top Badge */}
          <p
            className="inline-block px-7 py-2 rounded-full text-sm font-bold 
    shadow-md border border-red-300 bg-red-100/80 
    uppercase tracking-[0.25em] text-blue-800 mb-2"
          >
            New Arrivals
          </p>

          {/* Gradient Headline */}
          <h2
            className="
    text-2xl sm:text-4xl font-extrabold mt-3
    bg-gradient-to-r from-red-600 via-red-500 to-yellow-500 
    bg-clip-text text-transparent drop-shadow-xs
    "
          >
            Fresh Picks for this Season
          </h2>

          {/* Paragraph */}
          <p className="text-gray-700 mt-3 text-md font-medium mx-auto max-w-2xl">
            Fresh seasonal cracker collections are now available. <br />
            Be among the first to experience these premium new launches.
          </p>

          {/* Right-side pill (Desktop only) */}
          <div
            className="absolute right-0 top-4 hidden sm:flex items-center 
    gap-2 rounded-full border border-blue-300 bg-blue-50 px-4 py-1.5 
    text-xs text-blue-700 shadow-sm mt-14"
          >
            <span className="h-2 w-2 rounded-full bg-red-600 animate-pulse" />
            <span className="font-medium">All items are newly launched</span>
          </div>

          {/* Mobile pill below paragraph */}
          <div className="mt-4 flex sm:hidden justify-center">
            <div
              className="inline-flex items-center gap-2 rounded-full
      border border-blue-300 bg-blue-50 px-4 py-1.5 text-xs
      text-blue-700 shadow-sm"
            >
              <span className="h-2 w-2 rounded-full bg-red-600 animate-pulse" />
              <span className="font-medium">All items are newly launched</span>
            </div>
          </div>
        </div>

        {/* ====== Cards Grid ====== */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
          {newArrivals.map((item) => (
            <div
              key={item.id}
              className="
                group flex flex-col rounded-2xl border border-red-100 
                bg-white shadow-sm hover:shadow-xl hover:-translate-y-1 
                transition-all duration-300 overflow-hidden
                relative
              "
            >
              {/* glowing border top */}
              <div
                className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r 
                from-red-600 via-blue-500 to-red-600 opacity-60"
              />

              {/* Image */}
              <div className="relative w-full pt-[75%] bg-slate-100 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="
                    absolute inset-0 w-full h-full object-cover 
                    group-hover:scale-105 transition-transform duration-300
                  "
                />

                {/* NEW Badge */}
                <span
                  className="
                  absolute top-2 left-2 text-[10px] font-bold uppercase 
                  bg-red-600 text-white px-2 py-1 rounded-full shadow-md
                "
                >
                  NEW
                </span>

                {/* Tag (bottom-left) */}
                <span
                  className="
                  absolute bottom-2 left-2 text-[10px] bg-white/90 
                  text-blue-700 border border-blue-200 px-2 py-0.5 
                  rounded-full shadow-sm
                "
                >
                  {item.tag}
                </span>
              </div>

              {/* ===== Content Section ===== */}
              <div className="p-3 sm:p-4 flex flex-col flex-1">
                <h3 className="text-sm font-semibold text-slate-900 line-clamp-2">
                  {item.title}
                </h3>
                <p className="mt-1 text-xs text-slate-500 line-clamp-2">
                  {item.subtitle}
                </p>

                {/* Price + Rating */}
                <div className="mt-3 flex items-center justify-between">
                  {/* Price */}
                  <div>
                    <div className="flex items-baseline gap-1">
                      <span className="text-base font-bold text-red-600">
                        ₹{item.price}
                      </span>
                      <span className="text-xs text-slate-400 line-through">
                        ₹{item.mrp}
                      </span>
                    </div>
                    <p className="text-xs text-blue-600 font-medium">
                      You save ₹{item.mrp - item.price}
                    </p>
                  </div>

                  {/* Rating */}
                  <div className="flex items-center gap-1 text-xs text-slate-700">
                    <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                    <span>{item.rating}</span>
                  </div>
                </div>

                {/* Add to Cart Button */}
                <button
                  className="
                    mt-3 w-full rounded-xl bg-gradient-to-r 
                    from-red-600 to-red-700 text-white 
                    text-xs sm:text-sm font-semibold py-2 
                    hover:from-red-700 hover:to-red-800 
                    transition-colors shadow-md
                  "
                >
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
