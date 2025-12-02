import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

// Import Heroicons
import { ChevronLeftIcon, ChevronRightIcon } from '@heroicons/react/24/outline';

const testimonials = [
  {
    id: 1,
    name: "Rajesh Kumar",
    location: "Mumbai",
    avatar: "😀",
    rating: 5,
    comment:
      "Amazing quality crackers! Delivery was on time and packaging was excellent. Will order again.",
    date: "Nov 2024",
  },
  {
    id: 2,
    name: "Priya Sharma",
    location: "Delhi",
    avatar: "😊",
    rating: 5,
    comment:
      "Best crackers! Low smoke is perfect for kids. Very happy with purchase and service.",
    date: "Oct 2024",
  },
  {
    id: 3,
    name: "Amit Patel",
    location: "Ahmedabad",
    avatar: "🧑",
    rating: 5,
    comment:
      "Excellent quality and genuine ISI certified. Gift boxes are beautifully packed. Recommended!",
    date: "Nov 2024",
  },
  {
    id: 4,
    name: "Sneha Reddy",
    location: "Hyderabad",
    avatar: "👩",
    rating: 5,
    comment:
      "Fantastic collection with great prices. Bulk discount was amazing. Wonderful service!",
    date: "Oct 2024",
  },
];

const StarRating = ({ rating }) => {
  const filledStars = "⭐".repeat(rating);
  const emptyStars = "⭐".repeat(5 - rating);

  return (
    <div className="text-xl leading-none" aria-label={`Rating: ${rating} out of 5 stars`}>
      <span className="text-yellow-400">{filledStars}</span>
      <span className="text-gray-300 opacity-70">{emptyStars}</span>
    </div>
  );
};


const Testimonials = () => {
  const prevRef = React.useRef(null);
  const nextRef = React.useRef(null);

  return (
    <section className="py-20 bg-gradient-to-b from-gray-50 via-purple-50 to-white relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-10 left-10 text-6xl opacity-10 animate-float">💬</div>
      <div className="absolute bottom-10 right-10 text-6xl opacity-10 animate-float" style={{ animationDelay: '2s' }}>⭐</div>

      <div className="max-w-6xl mx-auto px-6 relative z-10">

        {/* Header */}
        <div className="text-center mb-14">
          <span className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white px-6 py-2 
          rounded-full font-bold text-sm inline-block mb-5 shadow-lg animate-pulse-slow">
            💬 Customer Reviews
          </span>
          <h2 className="text-5xl md:text-6xl font-extrabold bg-gradient-to-r
           from-primary via-gold to-orange-600 
          bg-clip-text text-transparent tracking-tight">
            What Our Customers Say
          </h2>
          <p className="text-gray-600 mt-3 text-xl font-medium">
            Trusted by thousands across India ⭐
          </p>
        </div>

        {/* Swiper Slider */}
        <Swiper
          modules={[Navigation, Pagination, Autoplay]}
          autoplay={{ delay: 3500, disableOnInteraction: false }}
          pagination={{ clickable: true }}
          navigation={{
            prevEl: prevRef.current,
            nextEl: nextRef.current,
          }}
          onBeforeInit={(swiper) => {
            swiper.params.navigation.prevEl = prevRef.current;
            swiper.params.navigation.nextEl = nextRef.current;
          }}
          spaceBetween={25}
          slidesPerView={1}
          breakpoints={{
            640: { slidesPerView: 1 },
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
            1280: { slidesPerView: 3 },
          }}
          className="pb-12"
        >
          {testimonials.map((item) => (
            <SwiperSlide key={item.id}>
              <div className="group relative bg-white p-8 rounded-2xl shadow-xl border-2 border-transparent
              hover:border-purple-300 hover:shadow-2xl transition-all duration-300 mb-10 hover:-translate-y-1 overflow-hidden">

                {/* Gradient Background Glow */}
                <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 via-pink-500/10 to-orange-500/10
                opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl" />

                {/* Quote Mark */}
                <div className="absolute top-4 right-6 text-6xl text-purple-200 opacity-30 font-serif">"</div>

                {/* Header/Avatar */}
                <div className="relative flex items-center gap-4 mb-5">
                  <div className="w-14 h-14 rounded-full bg-gradient-to-br from-primary to-gold 
                  flex items-center justify-center text-3xl shadow-lg group-hover:rotate-12 transition-transform duration-300">
                    {item.avatar}
                  </div>
                  <div>
                    <h4 className="font-bold text-lg text-gray-900">{item.name}</h4>
                    <p className="text-sm text-gray-500 font-medium">📍 {item.location}</p>
                  </div>
                </div>

                {/* Rating */}
                <div className="mb-4 relative">
                  <StarRating rating={item.rating} />
                </div>

                {/* Comment */}
                <p className="relative text-gray-700 italic leading-relaxed text-base font-medium mb-5">
                  "{item.comment}"
                </p>

                {/* Verified Badge with Shimmer */}
                <div className="relative inline-flex items-center gap-2 text-green-700 bg-gradient-to-r from-green-100 to-emerald-100 
                px-4 py-2 rounded-full text-xs font-extrabold shadow-md overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent 
                  animate-shimmer bg-size-200" />
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 relative z-10" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span className="relative z-10">Verified Purchase</span>
                </div>

                {/* Date */}
                <p className="mt-4 text-xs text-gray-400 font-semibold">{item.date}</p>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Custom Navigation Arrows */}
        <div className="absolute md:top-1/2 md:left-0 md:right-0 top-1/2 left-0 right-0
        z-10 flex justify-between -translate-y-1/2 px-4 md:-mx-16 pointer-events-none">
          <button
            ref={prevRef}
            className="swiper-button-prev pointer-events-auto bg-white rounded-full
             p-3 shadow-2xl hover:shadow-purple-500/30 hover:bg-gradient-to-r hover:from-primary
              hover:to-gold hover:text-white transition-all duration-300 focus:outline-none 
             focus:ring-2 focus:ring-offset-2 focus:ring-purple-500 group"
            aria-label="Previous testimonial"
          >
            <ChevronLeftIcon className="h-6 w-6 text-gray-700 group-hover:text-white transition-colors duration-300" />
          </button>
          <button
            ref={nextRef}
            className="swiper-button-next pointer-events-auto bg-white rounded-full p-3 
            shadow-2xl hover:shadow-purple-500/30 hover:bg-gradient-to-r hover:from-primary
             hover:to-gold hover:text-white transition-all duration-300 focus:outline-none 
            focus:ring-2 focus:ring-offset-2 focus:ring-primary group"
            aria-label="Next testimonial"
          >
            <ChevronRightIcon className="h-6 w-6 text-gray-700 group-hover:text-white transition-colors duration-300" />
          </button>
        </div>

      </div>

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-20px); }
        }
        @keyframes pulse-slow {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.9; transform: scale(1.05); }
        }
        @keyframes shimmer {
          0% { background-position: 200% center; }
          100% { background-position: -200% center; }
        }
        .animate-float {
          animation: float 4s ease-in-out infinite;
        }
        .animate-pulse-slow {
          animation: pulse-slow 3s ease-in-out infinite;
        }
        .animate-shimmer {
          animation: shimmer 3s linear infinite;
        }
        .bg-size-200 {
          background-size: 200% auto;
        }
      `}</style>
    </section>
  );
};

export default Testimonials;