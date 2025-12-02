import { Sparkles, Rocket, Gift, Star, Boxes, Flame } from "lucide-react";
import image6 from "../../assets/image6.png";
import banner from "../../assets/banner.jpg";

const Categories = () => {
  const categories = [
    { id: 1, name: "Sparklers", icon: { type: "image", value: image6 }, count: "25+ Items", gradient: "from-blue-400 to-cyan-500" },
    { id: 2, name: "Rockets", icon: { type: "icon", value: Rocket }, count: "30+ Items", gradient: "from-red-500 to-pink-500" },
    { id: 3, name: "Flower Pots", icon: { type: "icon", value: Flame }, count: "20+ Items", gradient: "from-purple-500 to-indigo-500" },
    { id: 4, name: "Gift Boxes", icon: { type: "icon", value: Gift }, count: "15+ Items", gradient: "from-teal-400 to-emerald-500" },
    { id: 5, name: "Chakkar", icon: { type: "icon", value: Star }, count: "18+ Items", gradient: "from-yellow-400 to-orange-500" },
    { id: 6, name: "Fancy Crackers", icon: { type: "icon", value: Boxes }, count: "35+ Items", gradient: "from-gray-600 to-slate-700" },
  ];

  return ( 
    <section className="py-16 bg-gradient-to-b from-purple-50 via-white 
    to-gray-50 relative overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-yellow-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000" />
      <div className="absolute bottom-0 left-1/2 w-96 h-96 bg-pink-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000" />

      <div className="max-w-6xl mx-auto px-4 relative z-10">

        {/* Header */}
        <div className="text-center mb-6">
          <span className="inline-block px-6 py-2 rounded-full bg-gradient-to-r
           from-[#1A1A3D] to-[#D4AF37] text-white text-sm font-bold mb-4 shadow-lg animate-pulse-slow">
            ✨ Explore Our Range
          </span>

          <h2 className="text-4xl md:text-5xl font-extrabold bg-gradient-to-r from-[#1A1A3D]
           via-[#3939a0] to-[#D4AF37] bg-clip-text text-transparent mb-3">
            Shop by Categories
          </h2>
          <p className="text-gray-600 text-lg font-medium">Find the perfect crackers for your celebration 🎉</p>
        </div>

        {/* Cards */}
        <div className="grid sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-6">
          {categories.map((category) => {
            const IconComponent = category.icon.value;

            return (
              <div
                key={category.id}
                className="group relative rounded-2xl bg-white text-center shadow-lg py-8 px-4 
                hover:shadow-2xl hover:-translate-y-3 transition-all duration-300 cursor-pointer
                border-2 border-transparent hover:border-gradient overflow-hidden"
                style={{
                  transform: 'perspective(1000px) rotateX(0deg) rotateY(0deg)',
                }}
                onMouseMove={(e) => {
                  const rect = e.currentTarget.getBoundingClientRect();
                  const x = e.clientX - rect.left;
                  const y = e.clientY - rect.top;
                  const centerX = rect.width / 2;
                  const centerY = rect.height / 2;
                  const rotateX = ((y - centerY) / centerY) * -10;
                  const rotateY = ((x - centerX) / centerX) * 10;
                  e.currentTarget.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-12px)`;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0)';
                }}
              >
                {/* Gradient Border Glow */}
                <div className={`absolute inset-0 bg-gradient-to-br ${category.gradient} opacity-0 
                group-hover:opacity-20 transition-opacity duration-300 rounded-2xl blur-xl`} />

                {/* Icon Wrapper */}
                <div className={`relative w-20 h-20 mx-auto rounded-2xl flex items-center justify-center 
                shadow-xl mb-5 bg-gradient-to-br ${category.gradient} text-white
                group-hover:scale-110 group-hover:rotate-6 transition-all duration-300`}>

                  {category.icon.type === "image" ? (
                    <img src={category.icon.value} alt={category.name} className="w-12 h-12 object-contain filter drop-shadow-lg" />
                  ) : (
                    <IconComponent size={36} className="drop-shadow-lg" />
                  )}

                  {/* Glow Effect */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${category.gradient} rounded-2xl blur-md opacity-60 -z-10`} />
                </div>

                <h3 className="text-lg font-bold text-gray-800 mb-1 group-hover:text-transparent 
                group-hover:bg-gradient-to-r group-hover:bg-clip-text group-hover:from-primary 
                group-hover:to-gold transition-all duration-300">
                  {category.name}
                </h3>
                <p className="text-gray-500 text-sm font-medium">{category.count}</p>

                <button className="mt-5 text-transparent bg-gradient-to-r from-orange-500 to-red-500 
                bg-clip-text font-bold hover:underline text-sm group-hover:scale-110 
                transition-transform duration-200">
                  View All →
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* Enhanced Banner */}
      <div className="px-4 md:px-20 py-5 relative z-10">
        <div className="relative w-full rounded-3xl overflow-hidden shadow-2xl group">

          {/* Background Image */}
          <img
            src={banner}
            alt="banner"
            className="w-full h-[400px] md:h-[450px] object-cover brightness-50 
            group-hover:scale-105 transition-transform duration-700"
          />

          {/* Animated Gradient Overlay
          <div className="absolute inset-0 bg-gradient-to-r from-purple-900/70 via-pink-900/60 to-orange-900/70 
          group-hover:from-purple-900/80 group-hover:via-pink-900/70 group-hover:to-orange-900/80 
          transition-all duration-500" /> */}

          {/* Sparkle Effects 
          <div className="absolute top-10 left-10 text-4xl animate-pulse">✨</div>
          <div className="absolute bottom-10 right-10 text-4xl animate-pulse animation-delay-1000">🎆</div> */}

          {/* Text Overlay */}
          <div className="absolute inset-0 flex flex-col items-center justify-center
           text-center text-white px-5">
            <div className="bg-yellow-400 text-black px-4 py-1 rounded-full text-xs
             font-bold mb-4 animate-bounce">
              LIMITED TIME OFFER
            </div>

            <h1 className="text-3xl md:text-5xl font-extrabold drop-shadow-2xl mb-4 
            bg-gradient-to-r from-white to-gold bg-clip-text text-transparent">
              Diwali Mega Sale 
            </h1>

            <p className="text-base md:text-xl font-light max-w-[600px] leading-relaxed mb-8">
              Get up to <span className="font-extrabold text-2xl md:text-3xl text-yellow-300 
              drop-shadow-lg">20% OFF</span> on all categories.
              <br />Celebrate this Diwali with safe and colorful fireworks!
            </p>

            <button className="group/btn relative px-8 py-4 bg-gradient-to-r from-yellow-400 to-orange-500 
            text-black font-bold text-lg rounded-full shadow-2xl 
            hover:shadow-yellow-400/50 hover:scale-105 active:scale-95 transition-all duration-300 
            overflow-hidden">
              <span className="relative z-10">Shop the Offer →</span>
              <div className="absolute inset-0 bg-gradient-to-r from-orange-500 to-yellow-400 
              opacity-0 group-hover/btn:opacity-100 transition-opacity duration-300" />
            </button>
          </div>

        </div>
      </div>

      <style jsx>{`
        @keyframes blob {
          0%, 100% { transform: translate(0, 0) scale(1); }
          25% { transform: translate(20px, -20px) scale(1.1); }
          50% { transform: translate(-20px, 20px) scale(0.9); }
          75% { transform: translate(20px, 20px) scale(1.05); }
        }
        @keyframes pulse-slow {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.8; }
        }
        .animate-blob {
          animation: blob 7s infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
        .animation-delay-1000 {
          animation-delay: 1s;
        }
        .animate-pulse-slow {
          animation: pulse-slow 3s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
};

export default Categories;
