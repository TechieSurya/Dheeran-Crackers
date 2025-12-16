import React, { useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

import { useCart } from "../../context/CartContext";

import { useNavigate } from "react-router-dom";

import image1 from "../../assets/box.jfif";
import image2 from "../../assets/Img4.jpg";
import image3 from "../../assets/sky.jpg";
import image4 from "../../assets/Img2.jpg";
import image5 from "../../assets/familypack.jfif";
import image6 from "../../assets/Img2.jpg";

const products = [
  {
    id: 1,
    name: "Premium Crackers Combo",
    price: 2499,
    originalPrice: 3499,
    image: image1,
    rating: 4.8,
    reviews: 245,
    discount: 29,
  },
  {
    id: 2,
    name: "Electric Sparklers Pack",
    price: 299,
    originalPrice: 499,
    image: image2,
    rating: 4.9,
    reviews: 189,
    discount: 40,
  },
  {
    id: 3,
    name: "Sky Shot Rockets - 10 Pcs",
    price: 899,
    originalPrice: 1299,
    image: image3,
    rating: 4.7,
    reviews: 156,
    discount: 31,
  },
  {
    id: 4,
    name: "Flower Pot Deluxe",
    price: 599,
    originalPrice: 799,
    image: image4,
    rating: 4.6,
    reviews: 203,
    discount: 25,
  },
  {
    id: 5,
    name: "Diwali Family Gift Box",
    price: 1999,
    originalPrice: 2999,
    image: image5,
    rating: 4.9,
    reviews: 312,
    discount: 33,
  },
  {
    id: 6,
    name: "Chakkar Special - 6 Pcs",
    price: 449,
    originalPrice: 649,
    image: image6,
    rating: 4.5,
    reviews: 178,
    discount: 31,
  },
];

export default function BestSellers() {
  const swiperRef = useRef(null);
  const { cart, addToCart } = useCart();
  const isInCart = (id) => cart.some((item) => item.id === id);

const navigate = useNavigate();

  const goToProducts = () => {
    navigate("/products");
    window.scrollTo(0, 0); // 🔥 instant top (no visible scroll)
  };

  

  return (
    <section
      className="py-20 bg-gradient-to-b from-white via-gray-50 
    to-white relative overflow-hidden font-family"
    >
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Heading */}
        <div className="text-center mb-10">
          <span
            className="inline-block px-6 py-2 rounded-full text-sm font-bold mb-4 
            shadow-sm border border-red-300 bg-red-100 uppercase tracking-[0.25em]
            text-blue-800 "
          >
            Customer Favorites
          </span>

          <h2
            className="text-2xl md:text-4xl py-2 font-extrabold tracking-tight
              bg-gradient-to-r from-red-600 via-red-500 to-yellow-500
              bg-clip-text text-transparent drop-shadow-md"
          >
            Best Selling Products
          </h2>

          <p className="text-gray-700 mt-3 text-md font-medium max-w-3xl mx-auto">
            Experience our highest-demand crackers, known for their premium
            quality and extraordinary effects. These best-sellers combine
            safety, brightness, and unbeatable performance to elevate your
            events. Perfect for Diwali, weddings, parties, and all festive
            celebrations.
          </p>
        </div>

        {/* Slider */}
        <Swiper
          modules={[Pagination, Autoplay]}
          onSwiper={(s) => (swiperRef.current = s)}
          autoplay={{ delay: 1800, disableOnInteraction: false }}
          loop={true}
          spaceBetween={24}
          slidesPerView={2}
          breakpoints={{
            0: { slidesPerView: 1 },
            640: { slidesPerView: 3 },
            1024: { slidesPerView: 4 }, // desktop: 4 cards
          }}
          pagination={{ clickable: true }} // <-- default Swiper pagination (no custom styles)
          className="pb-10"
        >
          {products.map((product) => (
            <SwiperSlide key={product.id} className="!h-auto">
              {/* Card */}
              <div
                className="bg-white rounded-2xl border border-gray-200 shadow-sm
                hover:shadow-lg transition-all duration-300 overflow-hidden relative mx-2
                hover:-translate-y-2 mt-10 mb-10"
              >
                {/* Image */}
                <div className="w-full h-52 bg-gray-100 overflow-hidden relative">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                  <span
                    className="absolute top-4 right-4 bg-gradient-to-r from-red-600
                   to-blue-600 text-white px-3 py-1 rounded-full text-xs 
                   font-extrabold shadow-lg animate-shimmer"
                  >
                    {product.discount}% OFF
                  </span>
                </div>

                {/* Content */}
                <div className="p-4 bg-white">
                  <h3 className="text-base font-semibold text-gray-900 mb-2 leading-tight">
                    {product.name}
                  </h3>

                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-yellow-600 text-sm">
                      ⭐ {product.rating}
                    </span>
                    <span className="text-blue-500 text-xs">
                      ({product.reviews})
                    </span>
                  </div>

                  <div className="mb-4">
                    <p className="text-red-600 text-2xl font-extrabold">
                      ₹{product.price}.00
                    </p>
                    <p className="text-gray-400 text-sm line-through">
                      ₹{product.originalPrice}.00
                    </p>
                  </div>

                 {/* Add to Cart Button */}
                <button
  disabled={isInCart(product.id)}
  onClick={() =>
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      qty: 1,
    })
  }
  className={`mt-3 w-full rounded-xl py-2 font-semibold transition-all
    ${
      isInCart(product.id)
        ? "bg-green-500 text-white cursor-not-allowed"
        : "bg-gradient-to-r from-red-600 to-red-700 text-white hover:from-red-700 hover:to-red-800"
    }`}
>
  {isInCart(product.id) ? "Added to Cart ✓" : "Add to Cart"}
</button>

                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* View All Button */}
        <div className="text-center mt-6">
          <button
            className="mt-3 px-10 rounded-xl bg-black text-white 
              text-xs sm:text-sm font-semibold py-2 
              hover:bg-blue-900 transition-colors shadow-md cursor-pointer
              active:bg-red-600"
              onClick={goToProducts}
          >
            View All Products →
          </button>
        </div>
      </div>

      <style jsx>{`
        @keyframes shimmer {
          0% {
            background-position: 200% center;
          }
          100% {
            background-position: -200% center;
          }
        }
        .animate-shimmer {
          background-size: 200% auto;
          animation: shimmer 3s linear infinite;
        }
      `}</style>
    </section>
  );
}
