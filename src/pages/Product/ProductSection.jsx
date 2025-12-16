import ProductCard from "./ProductCard";
import { Sparkles, Flame } from "lucide-react";

const ProductSection = ({ title, products }) => {
  // Different title variant styles based on section title
  const getTitleVariant = (title) => {
    const variants = {
      "1000 Wala": {
        icon: <Sparkles className="text-[#D4AF37]" size={32} />,
        gradient: "from-[#D4AF37] to-[#FFD700]",
        bgGradient: "from-[#D4AF37]/10 to-[#FFD700]/10",
        emoji: "💥",
      },
      "Night Crackers": {
        icon: <Flame className="text-[#FF6B35]" size={32} />,
        gradient: "from-[#FF6B35] to-[#FF8C61]",
        bgGradient: "from-[#FF6B35]/10 to-[#FF8C61]/10",
        emoji: "🎆",
      },
      // Default variant
      default: {
        icon: <Sparkles className="text-[#D4AF37]" size={32} />,
        gradient: "from-[#D4AF37] to-[#FF6B35]",
        bgGradient: "from-[#D4AF37]/10 to-[#FF6B35]/10",
        emoji: "🎯",
      },
    };

    return variants[title] || variants.default;
  };

  const variant = getTitleVariant(title);

  return (
    <div className="mb-16">
      {/* Section Header with Variant Style */}
      <div
        className={`relative bg-gradient-to-r ${variant.bgGradient} 
      rounded-2xl p-6 mb-8 overflow-hidden`}
      >
        {/* Decorative Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                "radial-gradient(circle, currentColor 1px, transparent 1px)",
              backgroundSize: "30px 30px",
            }}
          ></div>
        </div>

        <div className="relative flex items-center justify-between flex-wrap gap-4">
          {/* Title with Icon */}
          <div className="flex items-center gap-4">
            <div
              className={`w-16 h-16 bg-white rounded-2xl flex items-center 
                justify-center shadow-lg transform hover:rotate-12 
                transition-transform duration-300`}
            >
              {variant.icon}
            </div>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-3xl">{variant.emoji}</span>
                <h2
                  className={`text-xl md:text-3xl font-extrabold 
                  bg-gradient-to-r ${variant.gradient} bg-clip-text text-transparent`}
                >
                  {title}
                </h2>
              </div>
              <p className="text-gray-600 text-sm">
                Explore our premium collection
              </p>
            </div>
          </div>

          {/* Product Count Badge */}
          <div className="bg-white px-4 py-2 rounded-full shadow-md">
            <span className="text-sm font-semibold text-gray-700">
              {products.length} Products
            </span>
          </div>
        </div>

        {/* Decorative Corner Element */}
        <div
          className={`absolute -right-6 -bottom-6 w-32 h-32 bg-gradient-to-br ${variant.gradient} opacity-10 rounded-full blur-2xl`}
        ></div>
      </div>

      {/* Card Grid */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        {products.slice(0, 6).map((product, i) => (
          <ProductCard key={product.id} product={product} />

        ))}
      </div>

      {/* View All Button (optional) */}
      {products.length > 6 && (
        <div className="text-center mt-8">
          <button
            className={`px-8 py-3 bg-gradient-to-r ${variant.gradient} text-white font-bold rounded-full hover:scale-105 transition-transform duration-300 shadow-lg`}
          >
            View All {title} →
          </button>
        </div>
      )}
    </div>
  );
};

export default ProductSection;
