import { Star, ShoppingCart, Eye, Heart, Package } from "lucide-react";
import { useState } from "react";
import { useCart } from "../../context/CartContext";
import { useWishlist } from "../../context/WishlistContext";

const ProductCard = ({ product, onQuickView }) => {
  const [qty, setQty] = useState(1);

  // ✅ SAFETY: default inStock = true
  const isAvailable = product.inStock !== false;

  const discountPercent = product.originalPrice
    ? Math.round(
        ((product.originalPrice - product.price) / product.originalPrice) * 100
      )
    : 0;

  const { addToCart, cart } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();

  const isInCart = cart.some((item) => item.id === product.id);

  const handleIncrement = (e) => {
    e.stopPropagation();
    setQty((prev) => prev + 1);
  };

  const handleDecrement = (e) => {
    e.stopPropagation();
    if (qty > 1) setQty((prev) => prev - 1);
  };

  const handleAddToCart = (e) => {
    e.stopPropagation();
    addToCart({ ...product, qty });
    setQty(1);
  };

  return (
    <div className="group bg-white rounded-2xl shadow-sm border border-slate-100 hover:shadow-2xl transition-all duration-300 flex flex-col h-full overflow-hidden relative">
      {/* 🔴 Discount Badge */}
      {discountPercent > 0 && (
        <div className="absolute top-4 left-4 z-20">
          <span className="bg-red-600 text-white text-[10px] font-bold px-3 py-1 rounded-full shadow-md">
            -{discountPercent}%
          </span>
        </div>
      )}

      {/* ❤️ Wishlist */}
      <button
        onClick={(e) => {
          e.stopPropagation();
          toggleWishlist(product);
        }}
        className={`absolute top-4 right-4 z-20 p-2 rounded-full shadow-sm transition-all
          ${
            isInWishlist(product.id)
              ? "bg-red-50 text-red-600"
              : "bg-white text-slate-400 hover:bg-red-50 hover:text-red-600"
          }`}
      >
        <Heart
          size={18}
          className={isInWishlist(product.id) ? "fill-current" : ""}
        />
      </button>

      {/* 🖼️ Image */}
      <div
        className="relative h-56 overflow-hidden bg-slate-50 cursor-pointer"
        onClick={() => onQuickView(product)}
      >
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />

        {/* 👁️ Quick View */}
        <div className="absolute inset-0 bg-blue-900/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onQuickView(product);
            }}
            className="bg-white text-blue-900 w-10 h-10 rounded-full flex items-center justify-center hover:bg-blue-900 hover:text-white shadow-lg"
          >
            <Eye size={20} />
          </button>
        </div>

        {/* ❌ Sold Out Overlay */}
        {!isAvailable && (
          <div className="absolute inset-0 bg-white/70 backdrop-blur-sm flex items-center justify-center z-10">
            <span className="bg-slate-800 text-white px-4 py-1 rounded-full text-xs font-bold">
              Sold Out
            </span>
          </div>
        )}
      </div>

      {/* 📦 Content */}
      <div className="p-5 flex flex-col flex-1">
        <div className="flex items-center gap-1 mb-2">
          <Star size={14} className="text-yellow-400 fill-current" />
          <span className="text-xs font-semibold text-slate-500">
            4.8 (120)
          </span>
        </div>

        <h3
          onClick={() => onQuickView(product)}
          className="font-bold text-blue-950 text-lg mb-2 line-clamp-2 cursor-pointer hover:text-red-600"
        >
          {product.name}
        </h3>

        <div className="mt-auto">
          {/* 💰 Price + Stock */}
          <div className="flex items-end justify-between mb-4">
            <div>
              <p className="text-xs text-slate-400">Price</p>
              <div className="flex items-center gap-2">
                <span className="text-xl font-bold text-red-600">
                  ₹{product.price}
                </span>
                {product.originalPrice && (
                  <span className="text-sm text-slate-400 line-through">
                    ₹{product.originalPrice}
                  </span>
                )}
              </div>
            </div>

            {isAvailable ? (
              <div className="flex items-center gap-1 text-green-600 bg-green-50 px-2 py-1 rounded-md">
                <Package size={14} />
                <span className="text-[10px] font-bold">IN STOCK</span>
              </div>
            ) : (
              <div className="flex items-center gap-1 text-red-500 bg-red-50 px-2 py-1 rounded-md">
                <Package size={14} />
                <span className="text-[10px] font-bold">SOLD OUT</span>
              </div>
            )}
          </div>

          {/* 🛒 Cart Actions */}
          {isAvailable ? (
            <div className="flex items-center gap-3">
              {/* Qty */}
              <div className="flex items-center bg-slate-100 rounded-lg h-10 border">
                <button
                  onClick={handleDecrement}
                  className="w-8 h-full font-bold hover:bg-slate-300  text-slate-500"
                >
                  −
                </button>
                <span className="w-8 text-center font-bold text-blue-900">
                  {qty}
                </span>
                <button
                  onClick={handleIncrement}
                  className="w-8 h-full font-bold hover:bg-slate-300  text-slate-500"
                >
                  +
                </button>
              </div>

              {/* Add to Cart */}
              <button
                onClick={handleAddToCart}
                disabled={isInCart}
                className={`flex-1 h-10 rounded-lg font-bold flex items-center justify-center gap-2
                  ${
                    isInCart
                      ? "bg-green-600 text-white"
                      : "bg-blue-900 text-white hover:bg-red-600"
                  }`}
              >
                <ShoppingCart size={18} />
                {isInCart ? "Added" : "Add"}
              </button>
            </div>
          ) : (
            <button
              disabled
              className="w-full h-10 bg-slate-100 text-slate-400 rounded-lg font-bold cursor-not-allowed"
            >
              Notify Me
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
