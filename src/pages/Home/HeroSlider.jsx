import { useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { EffectFade, Autoplay } from "swiper/modules";
import image1 from '/src/assets/image1.jpg';
import image2 from '/src/assets/image2.jpg';

const HeroSlider = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Loading timeout animation
    setTimeout(() => setLoading(false), 3000);
  }, []);

  return (
    <>
      {/* Loader */}
      {loading && (
        <div className="fixed inset-0 z-50 flex flex-col justify-center items-center bg-gradient-to-br from-black via-gray-900 to-black transition-all duration-700 text-white">
          <h1 className="text-3xl font-bold bg-gradient-to-r from-orange-500
           to-yellow-300 bg-clip-text text-transparent animate-pulse">
            Sunset Media
          </h1>
          <div className="w-16 h-16 border-4 border-orange-400 border-t-transparent rounded-full animate-spin my-6"></div>
          <p className="text-gray-400 text-sm">
            Loading Experience...
          </p>
        </div>
      )}

      {/* Hero Section */}
      <section className="w-full h-screen relative overflow-hidden ">
        
        {/* Swiper Background */}
<Swiper
  modules={[EffectFade, Autoplay]}
  effect="fade"
  loop
  autoplay={{ delay: 4000 }}
  className="absolute inset-0 w-full h-full"
>
  {/* Slide 1 */}
  <SwiperSlide>
    <img
      src={image1}
      className="w-full h-full object-cover"
      alt="fireworks"
    />
  </SwiperSlide>

  {/* Slide 2 */}
  <SwiperSlide>
    <img
      src={image2}
      className="w-full h-full object-cover"
      alt="festival"
    />
  </SwiperSlide>

  {/* Slide 3 */}
  <SwiperSlide>
    <img
      src={image1}
      className="w-full h-full object-cover"
      alt="crackers"
    />
  </SwiperSlide>
</Swiper>


        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-black"></div>

        {/* Content */}
        <div className="relative z-20 flex flex-col items-center justify-center h-full 
        text-center px-6">
          <h1 className="text-3xl md:text-5xl font-extrabold bg-gradient-to-r 
          from-white to-orange-400 bg-clip-text text-transparent drop-shadow-md animate-fade-in">
            We Are Sunset Media Studio
          </h1>

          <p className="mt-4 max-w-2xl text-gray-300 text-sm md:text-lg animate-slide-up">
            Crafting cinematic content that brings your ideas to life with stunning visuals and storytelling.
          </p>

          <a
            href="#portfolio"
            className="mt-8 px-8 py-3 rounded-full text-lg font-semibold bg-gradient-to-r
             from-orange-500 to-red-600 hover:scale-105 transition-all shadow-xl"
          >
            Explore Our Work
          </a>
        </div>
      </section>
    </>
  );
};

export default HeroSlider;
