import { Star, Minus, Plus, ShoppingCart, Tag, Package } from "lucide-react";
import { useState } from "react";
import { useCart } from "../../context/CartContext";

const ProductCard = ({ product }) => {
  const [qty, setQty] = useState(1);
  const discountPercent = Math.round(
    ((product.originalPrice - product.salePrice) / product.originalPrice) * 100
  );

  const { addToCart } = useCart();

  return (
    <div
      className="group relative bg-white rounded-2xl shadow-md hover:shadow-2xl
     overflow-hidden border-2 border-gray-100 hover:border-[#D4AF37]/30 
     transition-all duration-300 font-family"
    >
      {/* Discount Badge */}
      {discountPercent > 0 && (
        <div
          className="absolute top-3 left-3 z-10 bg-gradient-to-r from-red-500
         to-orange-500 text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg"
        >
          {discountPercent}% OFF
        </div>
      )}

      {/* Stock Badge */}
      <div
  className={`absolute top-3 right-3 px-3 py-1 rounded-full text-xs font-bold ${
    product.outOfStock
      ? "bg-red-500 text-white"
      : "bg-green-500 text-white"
  }`}
>
  {product.outOfStock ? "Out of Stock" : "In Stock"}
</div>



      {/* Product Image Container */}
      <div className="relative bg-gradient-to-br from-gray-50 to-gray-100 overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-46 object-cover group-hover:scale-110 
          transition-transform duration-500"
        />
        {/* Gradient Overlay on Hover */}
        <div
          className="absolute inset-0 bg-gradient-to-t from-black/20
         to-transparent opacity-0 group-hover:opacity-100 
         transition-opacity duration-300"
        ></div>
      </div>

      {/* Content */}
      <div className="p-5 space-y-1">
        {/* Product Title */}
        <h3
          className="text-md font-bold text-[#1A1A3D] group-hover:text-[#D4AF37]
         transition-colors duration-300 line-clamp-2 min-h-[0.5rem]"
        >
          {product.name}
        </h3>

        {/* Rating & Reviews */}
        <div className="flex items-center justify-between">
  <div className="flex items-center gap-1">
    {[...Array(5)].map((_, i) => (
      <Star
        key={i}
        size={16}
        className={
          i < (product.rating || 4)
            ? "fill-[#FFD700] text-[#FFD700]"
            : "text-gray-300"
        }
      />
    ))}
  </div>

  <span className="text-xs text-gray-500">
    ({product.reviews || 150} reviews)
  </span>
</div>


        {/* Price Section */}
        {/* Price Section */}
<div className="bg-gradient-to-r from-[#D4AF37]/10 to-[#FF6B35]/10 rounded-xl p-3">
  <div className="flex items-baseline gap-2 mb-1">
    <span className="text-xl font-extrabold text-red-600">
      ₹{product.price}
    </span>
    {product.mrp && (
      <span className="text-gray-400 text-sm line-through">
        ₹{product.mrp}
      </span>
    )}
  </div>
</div>


        {/* Quantity Selector */}
        <div className="flex items-center justify-between bg-gray-50 rounded-xl p-2">
          <span className="text-xs font-semibold text-gray-700 flex items-center gap-1">
            <Package size={16} />
            Quantity:
          </span>
          <div className="flex items-center gap-2">
            <button
              className="w-8 h-8 flex items-center justify-center border-2 border-gray-300
               rounded-xl hover:border-[#D4AF37] hover:bg-[#D4AF37] 
               hover:text-white transition-all duration-300"
              onClick={(e) => {
                e.stopPropagation();
                qty > 1 && setQty(qty - 1);
              }}
            >
              <Minus size={16} />
            </button>

            <span className="font-bold text-lg w-8 text-center">{qty}</span>

            <button
              className="w-8 h-8 flex items-center justify-center border-2
               border-gray-300 rounded-lg hover:border-[#D4AF37] 
               hover:bg-[#D4AF37] hover:text-white transition-all duration-300"
              onClick={(e) => {
                e.stopPropagation();
                setQty(qty + 1);
              }}
            >
              <Plus size={16} />
            </button>
          </div>
        </div>

        {/* Add to Cart Button */}
       <button
  disabled={product.outOfStock}
  onClick={(e) => {
    e.stopPropagation();
    if (!product.outOfStock) {
      addToCart({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        qty,
      });
    }
  }}
  className={`w-full py-3 rounded-xl font-bold
    flex items-center justify-center gap-2
    transition-all duration-300
    ${
      product.outOfStock
        ? "bg-gray-300 text-gray-500 cursor-not-allowed"
        : "bg-gradient-to-r from-red-600 to-red-700 text-white hover:from-red-700 hover:to-red-800"
    }`}
>
  <ShoppingCart size={18} />
  <span>Add to Cart</span>
</button>


      </div>

      {/* Hover Glow Effect */}
      <div
        className="absolute inset-0 rounded-2xl bg-gradient-to-br 
      from-[#D4AF37]/0 to-[#FF6B35]/0 group-hover:from-[#D4AF37]/5 
      group-hover:to-[#FF6B35]/5 pointer-events-none transition-all duration-300"
      ></div>
    </div>
  );
};

export default ProductCard;
