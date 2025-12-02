import React from "react";

import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

const products = [
    {
        id: 1,
        name: 'Premium Crackers Combo',
        price: 2499,
        originalPrice: 3499,
        image: 'https://images.unsplash.com/photo-1571171637578-41bc2dd41cd2?w=400',
        rating: 4.8,
        reviews: 245,
        discount: 29
    },
    {
        id: 2,
        name: 'Electric Sparklers Pack',
        price: 299,
        originalPrice: 499,
        image: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=400',
        rating: 4.9,
        reviews: 189,
        discount: 40
    },
    {
        id: 3,
        name: 'Sky Shot Rockets - 10 Pcs',
        price: 899,
        originalPrice: 1299,
        image: 'https://images.unsplash.com/photo-1467810563316-b5476525c0f9?w=400',
        rating: 4.7,
        reviews: 156,
        discount: 31
    },
    {
        id: 4,
        name: 'Flower Pot Deluxe',
        price: 599,
        originalPrice: 799,
        image: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=400',
        rating: 4.6,
        reviews: 203,
        discount: 25
    },
    {
        id: 5,
        name: 'Diwali Family Gift Box',
        price: 1999,
        originalPrice: 2999,
        image: 'https://images.unsplash.com/photo-1513885535751-8b9238bd345a?w=400',
        rating: 4.9,
        reviews: 312,
        discount: 33
    },
    {
        id: 6,
        name: 'Chakkar Special - 6 Pcs',
        price: 449,
        originalPrice: 649,
        image: 'https://images.unsplash.com/photo-1481819613568-3a0f27d3e89d?w=400',
        rating: 4.5,
        reviews: 178,
        discount: 31
    }
];

const BestSellers = () => {
    return (
        <section className="py-20 bg-gradient-to-b from-white via-purple-50 to-white 
        relative overflow-hidden">
            {/* Decorative Elements */}
            <div className="absolute top-20 right-10 text-6xl opacity-10 animate-spin-slow">🎆</div>
            <div className="absolute bottom-20 left-10 text-6xl opacity-10 
            animate-spin-slow" style={{ animationDelay: '2s' }}>✨</div>

            <div className="max-w-7xl mx-auto px-6">

                {/* Header Section */}
                <div className="text-center mb-14 ">
                    <span className="inline-block px-6 py-2 bg-gradient-to-r from-primary
                     to-gold text-white rounded-full text-sm font-bold mb-4 
                    shadow-lg animate-pulse-slow">
                        ⭐ Customer Favorites
                    </span>
                    <h2 className="text-4xl md:text-5xl  font-extrabold bg-gradient-to-r from-primary  to-gold 
                    bg-clip-text text-transparent tracking-tight">
                        Best Selling Products
                    </h2>
                    <p className="text-gray-600 mt-3 text-lg font-medium">
                        Top-rated crackers loved by thousands ❤️
                    </p>
                </div>

                {/* Swiper Slider Component */}
                <Swiper
                    modules={[Pagination, Autoplay]}
                    autoplay={{ delay: 3500, disableOnInteraction: false }}
                    pagination={{ clickable: true }}
                    spaceBetween={25}
                    slidesPerView={1.2}
                    breakpoints={{
                        640: { slidesPerView: 2.2 },
                        768: { slidesPerView: 3 },
                        1024: { slidesPerView: 4 },
                    }}
                    className="pb-12"
                >
                    {products.map((product) => (
                        <SwiperSlide key={product.id}>
                            <ProductCard product={product} />
                        </SwiperSlide>
                    ))}
                </Swiper>

                {/* Footer Section */}
                <div className="text-center mt-8">
                    <button className="group relative px-10 py-4 bg-gradient-to-r from-gray-800
                     to-gray-900 text-white rounded-full 
                    text-base font-bold hover:shadow-2xl hover:shadow-gray-800/50 hover:scale-105 
                    transition-all duration-300 overflow-hidden cursor-pointer">
                        <span className="relative z-10">View All Products →</span>
                        <div className="absolute inset-0 bg-gradient-to-r from-primary
                         to-gold opacity-0  group-hover:opacity-100 transition-opacity
                         duration-300" />
                    </button>
                </div>
            </div>

            <style jsx>{`
                @keyframes spin-slow {
                    from { transform: rotate(0deg); }
                    to { transform: rotate(360deg); }
                }
                @keyframes pulse-slow {
                    0%, 100% { opacity: 1; transform: scale(1); }
                    50% { opacity: 0.9; transform: scale(1.05); }
                }
                .animate-spin-slow {
                    animation: spin-slow 20s linear infinite;
                }
                .animate-pulse-slow {
                    animation: pulse-slow 3s ease-in-out infinite;
                }
            `}</style>
        </section>
    );
};


const ProductCard = ({ product }) => {

    const filledStars = '⭐'.repeat(Math.floor(product.rating));
    const emptyStars = '⭐'.repeat(5 - Math.floor(product.rating));

    return (
        <div className="group bg-white rounded-2xl overflow-hidden shadow-xl border border-gray-100 
        hover:shadow-2xl hover:border-purple-300 transition-all duration-300 mb-10 
        hover:-translate-y-2 relative">

            {/* Animated Gradient Border Glow */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary via-orange-500  to-gold
            opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-300 -z-10" />

            {/* Image Wrapper */}
            <div className="relative w-full h-56 bg-gradient-to-br from-gray-100 to-gray-200 overflow-hidden">
                <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-700 
                    group-hover:scale-110"
                />

                {/* Shimmer Discount Badge */}
                <span className="absolute top-4 right-4 bg-gradient-to-r from-green-500 
                to-emerald-600 text-white 
                px-4 py-2 rounded-full text-xs font-extrabold shadow-lg
                animate-shimmer bg-size-200">
                    {product.discount}% OFF
                </span>

                {/* Quick View Overlay */}
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 
                transition-opacity duration-300 flex items-center justify-center">
                    <button className="px-6 py-2 bg-white text-gray-900 font-bold rounded-full 
                    transform scale-90 group-hover:scale-100 transition-transform duration-300">
                        Quick View
                    </button>
                </div>
            </div>

            {/* Content */}
            <div className="p-6 bg-gradient-to-b from-white to-purple-50/30">
                {/* Rating */}
                <div className="flex items-center gap-2 mb-3">
                    <span className="text-sm">
                        <span className="text-yellow-400 text-xl leading-none">{filledStars}</span>
                        <span className="text-gray-300 opacity-70 text-xl leading-none">{emptyStars}</span>
                    </span>
                    <span className="text-sm text-gray-600 font-semibold">({product.reviews})</span>
                </div>

                {/* Product Name */}
                <h3 className="text-lg font-bold text-gray-900 mb-4 min-h-[50px] leading-tight 
                group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-primary 
                group-hover:to-gold group-hover:bg-clip-text transition-all duration-300">
                    {product.name}
                </h3>

                {/* Pricing */}
                <div className="flex items-center gap-3 mb-5">
                    <span className="text-2xl font-extrabold bg-gradient-to-r from-primary
                     to-gold bg-clip-text text-transparent">
                    
                        ₹{product.price}
                    </span>
                    <span className="text-base text-gray-400 line-through font-medium">
                        ₹{product.originalPrice}
                    </span>
                </div>

                {/* Cart Button with Ripple Effect */}
                <button className="group/btn relative w-full py-3 bg-gradient-to-r from-primary to-gold
                text-white rounded-xl text-base font-bold hover:shadow-xl hover:shadow-primary/50 
                transition-all duration-300 overflow-hidden active:scale-95">
                    <span className="relative z-10">Add to Cart 🛒</span>
                    <div className="absolute inset-0 bg-gradient-to-r from-primary to-gold
                    opacity-0 group-hover/btn:opacity-100 transition-opacity duration-300" />
                </button>
            </div>

            <style jsx>{`
                @keyframes shimmer {
                    0% { background-position: 200% center; }
                    100% { background-position: -200% center; }
                }
                .animate-shimmer {
                    background-size: 200% auto;
                    animation: shimmer 3s linear infinite;
                }
            `}</style>
        </div>
    );
};

export default BestSellers;