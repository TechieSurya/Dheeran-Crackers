import React from "react";
import { Rocket, Gift, Star, Boxes, Flame, Sparkles } from "lucide-react";
import image6 from "../../assets/image6.png";
import banner from "../../assets/banner.jpg";

const categories = [
  {
    id: 1,
    name: "Sparklers",
    count: "25+ Items",
    type: "image",
    icon: image6,
  },
  {
    id: 2,
    name: "Rockets",
    count: "30+ Items",
    type: "icon",
    icon: Rocket,
  },
  {
    id: 3,
    name: "Flower Pots",
    count: "20+ Items",
    type: "icon",
    icon: Flame,
  },
  {
    id: 4,
    name: "Gift Boxes",
    count: "15+ Items",
    type: "icon",
    icon: Gift,
  },
  {
    id: 5,
    name: "Chakkar",
    count: "18+ Items",
    type: "icon",
    icon: Star,
  },
  {
    id: 6,
    name: "Fancy Crackers",
    count: "35+ Items",
    type: "icon",
    icon: Boxes,
  },
];

const Categories = () => {
  return (
    <section className="bg-slate-50 py-16">
      {/* TOP: TITLE */}
      <div className="max-w-6xl mx-auto px-4 text-center mb-10">
        <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full 
        bg-amber-100 text-amber-700 text-xs font-semibold mb-3">
          <Sparkles size={14} />
          <span>Festive Crackers Collection</span>
        </div>

        <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-2">
          Shop by Categories
        </h2>
        <p className="text-slate-600 max-w-xl mx-auto text-sm md:text-base">
          Discover colorful, safe and exciting crackers for every celebration.
        </p>
      </div>

      {/* CATEGORY GRID */}
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-5">
          {categories.map((item) => {
            const Icon = item.type === "icon" ? item.icon : null;

            return (
              <div
                key={item.id}
                className="bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-lg transition-shadow duration-200 p-4 flex flex-col items-center text-center cursor-pointer"
              >
                {/* Icon */}
                <div className="w-14 h-14 md:w-16 md:h-16 rounded-full bg-orange-800 flex items-center justify-center mb-3">
                  {item.type === "image" ? (
                    <img
                      src={item.icon}
                      alt={item.name}
                      className="w-10 h-10 object-contain"
                    />
                  ) : (
                    <Icon className="text-white" size={28} />
                  )}
                </div>

                {/* Text */}
                <h3 className="text-xs md:text-sm font-semibold text-slate-900 mb-1">
                  {item.name}
                </h3>
                <p className="text-[11px] md:text-xs text-slate-500">
                  {item.count}
                </p>

                <button className="mt-3 text-[11px] md:text-xs font-semibold text-orange-600 hover:text-orange-700">
                  View All →
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* BOTTOM BANNER */}
<div className="max-w-6xl mx-auto px-4 mt-14">
  <div
    className="relative rounded-3xl overflow-hidden shadow-2xl h-[250px] md:h-[350px] lg:h-[400px] flex items-center justify-center"
    style={{
      backgroundImage: `url(${banner})`,
      backgroundSize: "cover",
      backgroundPosition: "center",
    }}
  >
    {/* Overlay */}
    <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-transparent"></div>

    {/* CONTENT */}
    <div className="relative z-10 text-center  px-6 md:px-12 max-w-[600px]">
      <p className="text-yellow-700 bg-orange-100  px-6 
          py-2 rounded-full font-bold  inline-block mb-5 shadow-md animate-pulse-slow
          border border-orange-300 text-xs uppercase tracking-[0.2em]">
        Limited Time Offer
      </p>

      <h3 className="text-2xl md:text-4xl font-extrabold text-white mb-3 leading-tight">
        Diwali Mega Sale
      </h3>

      <p className="text-sm md:text-lg text-gray-200 mb-6">
        Get up to{" "}
        <span className="font-bold text-yellow-400 md:text-2xl">20% OFF</span>{" "}
        on all categories. Make this Diwali brighter and safer with premium
        cracker deals.
      </p>

      <button className="px-8 py-2 bg-gradient-to-r from-yellow-400
       to-orange-500 text-black font-semibold text-sm md:text-base 
       rounded-full hover:scale-105 transition-all shadow-xl cursor-pointer">
        Shop the Offer →
      </button>
    </div>
  </div>
</div>

    </section>
  );
};

export default Categories;
