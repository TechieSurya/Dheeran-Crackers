import React, { useState } from "react";
import { Star } from "lucide-react";
import image3 from "../../assets/fireworks.png";
import firecracker from "../../assets/firecracker.png";

const products = [
  { id: 1, name: "Sky Shot Rockets", price: "₹999", img: image3 },
  { id: 2, name: "Kids Sparklers Pack", price: "₹599", img: firecracker },
  { id: 3, name: "King Bombs Combo", price: "₹1299", img: "/img/bomb.png" },
  { id: 4, name: "Mega Festival Box", price: "₹4999", img: "/img/giftbox.png" },
  { id: 5, name: "Night Crackers Kit", price: "₹1599", img: "/img/spark.png" },
  { id: 6, name: "Premium Rockets Set", price: "₹1999", img: "/img/rocket2.png" },
];

const NewArrivals = () => {
  const [mobileCurrent, setMobileCurrent] = useState(0);
  const [desktopCurrent, setDesktopCurrent] = useState(0);

  const visibleDesktop = 3;
  const maxStart =
    products.length > visibleDesktop ? products.length - visibleDesktop : 0;

  const mobilePrev = () =>
    setMobileCurrent((c) => (c === 0 ? products.length - 1 : c - 1));
  const mobileNext = () =>
    setMobileCurrent((c) => (c === products.length - 1 ? 0 : c + 1));

  const desktopPrev = () =>
    setDesktopCurrent((c) => (c === 0 ? maxStart : c - 1));

  const desktopNext = () =>
    setDesktopCurrent((c) => (c === maxStart ? 0 : c + 1));

  const stepPercent = 100 / visibleDesktop;

  return (
    <section className="relative py-20 px-6 bg-gradient-to-b from-orange-50 to-white overflow-hidden">
      <div className="max-w-7xl mx-auto text-center relative z-10">
        <span className="inline-block text-sm tracking-widest text-orange-700 bg-orange-100 px-6 py-2
         rounded-full font-semibold shadow-md border border-orange-300">
          NEW ARRIVALS
        </span>

        <h2 className="text-4xl md:text-5xl font-extrabold text-orange-800 mt-4">
          Fresh Stock Just Arrived
        </h2>

        <p className="text-gray-600 text-lg mt-3">
          Explore the latest premium products available now
        </p>

        {/* Mobile Slider */}
        <div className="relative mt-12 md:hidden">
          <div className="overflow-hidden">
            <div
              className="flex transition-transform duration-500"
              style={{ transform: `translateX(-${mobileCurrent * 100}%)` }}
            >
              {products.map((item) => (
                <div key={item.id} className="w-full flex-shrink-0 px-1">
                  <ProductCard item={item} />
                </div>
              ))}
            </div>
          </div>

          {/* Arrows */}
          <button
            onClick={mobilePrev}
            className="absolute left-3 top-1/2 -translate-y-1/2 bg-orange-500 text-white w-10 h-10 rounded-full shadow-lg hover:bg-orange-400 transition"
          >
            ❮
          </button>

          <button
            onClick={mobileNext}
            className="absolute right-3 top-1/2 -translate-y-1/2 bg-orange-500 text-white w-10 h-10 rounded-full shadow-lg hover:bg-orange-400 transition"
          >
            ❯
          </button>

          <div className="flex justify-center gap-2 mt-6">
            {products.map((_, i) => (
              <button
                key={i}
                onClick={() => setMobileCurrent(i)}
                className={`h-2.5 rounded-full transition-all duration-300 ${
                  mobileCurrent === i
                    ? "w-8 bg-orange-500"
                    : "w-2.5 bg-gray-400"
                }`}
              />
            ))}
          </div>
        </div>

        {/* Desktop Slider */}
        <div className="relative mt-14 hidden md:block">
          <div className="overflow-hidden">
            <div
              className="flex transition-transform duration-500"
              style={{
                transform: `translateX(-${desktopCurrent * stepPercent}%)`,
              }}
            >
              {products.map((item) => (
                <div key={item.id} className="w-full md:w-1/3 flex-shrink-0 px-4">
                  <ProductCard item={item} />
                </div>
              ))}
            </div>
          </div>

          <button
            onClick={desktopPrev}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1/2 bg-orange-500 text-white w-12 h-12 rounded-full shadow-xl hover:bg-orange-400 transition"
          >
            ❮
          </button>

          <button
            onClick={desktopNext}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 bg-orange-500 text-white w-12 h-12 rounded-full shadow-xl hover:bg-orange-400 transition"
          >
            ❯
          </button>

          <div className="flex justify-center gap-2 mt-8">
            {Array.from({ length: maxStart + 1 }).map((_, i) => (
              <button
                key={i}
                onClick={() => setDesktopCurrent(i)}
                className={`h-3 rounded-full transition-all duration-300 ${
                  desktopCurrent === i
                    ? "w-10 bg-orange-500"
                    : "w-3 bg-gray-400"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const ProductCard = ({ item }) => {
  return (
    <div className="group bg-white p-8 rounded-2xl shadow-lg border border-orange-200 
    hover:border-orange-400 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">
      <div className="w-full h-40 flex items-center justify-center mb-6">
        <img
          src={item.img}
          alt={item.name}
          className="w-28 h-28 object-contain transition-transform duration-300 
          group-hover:scale-110"
        />
      </div>

      <h3 className="text-xl font-semibold text-gray-800 mb-2">
        {item.name}
      </h3>

      <div className="flex justify-center gap-1 text-yellow-400 my-3">
        {[...Array(5)].map((_, i) => (
          <Star key={i} size={18} fill="#FACC15" />
        ))}
      </div>

      <p className="text-orange-600 text-2xl font-bold mb-5">{item.price}</p>

      {/* 👉 Updated Button */}
      <button
        className="group/btn relative px-10 py-2 
        bg-gradient-to-r from-[#EA580C] to-[#D4AF37]
        text-white rounded-xl text-base font-bold hover:shadow-xl 
        hover:shadow-amber-300/60 transition-all duration-300 
        overflow-hidden active:scale-95 cursor-pointer"
      >
        <span className="relative z-10">Buy Now</span>
        <div
          className="absolute inset-0 bg-gradient-to-r 
          from-[#D4AF37] to-[#EA580C] opacity-0 
          group-hover/btn:opacity-100 transition-opacity duration-300"
        />
      </button>
    </div>
  );
};


export default NewArrivals;
