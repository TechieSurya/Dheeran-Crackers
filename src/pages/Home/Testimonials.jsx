import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { ChevronLeftIcon, ChevronRightIcon } from '@heroicons/react/24/outline';

const testimonials = [
  {
    id: 1,
    name: "Rajesh Kumar",
    location: "Mumbai",
    avatar: "😀",
    rating: 5,
    comment: "Amazing quality crackers! Delivery was on time and packaging was excellent. Will order again.",
    date: "Nov 2024",
  },
  {
    id: 2,
    name: "Priya Sharma",
    location: "Delhi",
    avatar: "😊",
    rating: 5,
    comment: "Best crackers! Low smoke is perfect for kids. Very happy with purchase and service.",
    date: "Oct 2024",
  },
  {
    id: 3,
    name: "Amit Patel",
    location: "Ahmedabad",
    avatar: "🧑",
    rating: 5,
    comment: "Excellent quality and genuine ISI certified. Gift boxes are beautifully packed. Recommended!",
    date: "Nov 2024",
  },
  {
    id: 4,
    name: "Sneha Reddy",
    location: "Hyderabad",
    avatar: "👩",
    rating: 5,
    comment: "Fantastic collection with great prices. Bulk discount was amazing. Wonderful service!",
    date: "Oct 2024",
  },
];

const StarRating = ({ rating }) => {
  const filled = "⭐".repeat(rating);
  const empty = "⭐".repeat(5 - rating);

  return (
    <div className="text-xl leading-none">
      <span className="text-yellow-400">{filled}</span>
      <span className="text-gray-300 opacity-70">{empty}</span>
    </div>
  );
};

const Testimonials = () => {
  const prevRef = React.useRef(null);
  const nextRef = React.useRef(null);

  return (
    <section className="py-20 bg-gradient-to-b from-orange-50 to-white relative overflow-hidden">
      
      {/* Soft floating icons */}
      <div className="absolute top-10 left-10 text-6xl opacity-10 animate-float">💬</div>
      <div className="absolute bottom-10 right-10 text-6xl opacity-10 animate-float" style={{ animationDelay: "2s" }}>⭐</div>

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        
        {/* Heading */}
        <div className="text-center mb-14">
          <span className="text-orange-700 bg-orange-100  px-6 
          py-2 rounded-full font-bold text-sm inline-block mb-5 shadow-md animate-pulse-slow
          border border-orange-300">
            Customer Reviews
          </span>

          <h2 className="text-5xl md:text-6xl font-extrabold text-orange-800 bg-clip-text 
            tracking-tight py-5">
            What Our Customers Say
          </h2>

          <p className="text-gray-600 mt-3 text-xl font-medium">
            Trusted by thousands across India
          </p>
        </div>

        {/* Swiper */}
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
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
          className="pb-12"
        >
          {testimonials.map((item) => (
            <SwiperSlide key={item.id}>
              <div className="group relative bg-white p-8 rounded-2xl shadow-xl border-2 border-transparent hover:border-orange-300 hover:shadow-2xl transition-all duration-300 mb-10 hover:-translate-y-1 overflow-hidden">
                
                {/* Soft gold-orange hover glow */}
                <div className="absolute inset-0 bg-gradient-to-br from-orange-200/20 via-yellow-200/20 to-orange-100/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl" />

                {/* Avatar */}
                <div className="relative flex items-center gap-4 mb-5">
                  <div className="w-14 h-14 rounded-full bg-gradient-to-br from-orange-500 to-yellow-400 flex items-center justify-center text-3xl shadow-lg group-hover:rotate-12 transition-transform duration-300">
                    {item.avatar}
                  </div>
                  <div>
                    <h4 className="font-bold text-lg text-gray-900">{item.name}</h4>
                    <p className="text-sm text-gray-500 font-medium">📍 {item.location}</p>
                  </div>
                </div>

                {/* Rating */}
                <div className="mb-4">
                  <StarRating rating={item.rating} />
                </div>

                {/* Comment */}
                <p className="text-gray-700 italic leading-relaxed text-base font-medium mb-5">
                  "{item.comment}"
                </p>

                {/* Verified Badge */}
                <div className="inline-flex items-center gap-2 text-orange-700 bg-orange-100 px-4 py-2 rounded-full text-xs font-extrabold shadow-md">
                  <span>✔ Verified Purchase</span>
                </div>

                <p className="mt-4 text-xs text-gray-400 font-semibold">{item.date}</p>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Navigation Buttons */}
        <div className="absolute md:top-90 top-130 left-0 right-0 z-10 flex justify-between -translate-y-1/2 px-4 pointer-events-none">
          <button
            ref={prevRef}
            className="pointer-events-auto bg-white  rounded-full p-3 shadow-xl
             hover:bg-orange-500 hover:text-white transition-all duration-300"
          >
            <ChevronLeftIcon className="h-6 w-6" />
          </button>
          <button
            ref={nextRef}
            className="pointer-events-auto bg-white rounded-full p-3 shadow-xl
             hover:bg-orange-500 hover:text-white transition-all duration-300"
          >
            <ChevronRightIcon className="h-6 w-6" />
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
        .animate-float { animation: float 4s ease-in-out infinite; }
        .animate-pulse-slow { animation: pulse-slow 3s ease-in-out infinite; }
      `}</style>
    </section>
  );
};

export default Testimonials;
