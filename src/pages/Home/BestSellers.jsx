import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

import { useCart } from "../../context/CartContext";
import { useWishlist } from "../../context/WishlistContext";
import { useNavigate } from "react-router-dom";
import { Heart, Eye, ShoppingCart, Star } from "lucide-react";

import { useProducts } from "../../admin/ProductContext";

export default function BestSellers() {
  const { products, loading } = useProducts();
  
  const { cart, addToCart } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();
  const navigate = useNavigate();

  const isInCart = (id) => cart.some((item) => item.id === id);

  if (loading) {
    return (
      <div className="py-24 text-center font-bold text-xl text-blue-900">
        Loading Best Sellers...
      </div>
    );
  }

  // ⭐ Pick latest 6 products as Best Sellers
  const bestSellers = [...products].reverse().slice(0, 6);

  const goToProducts = () => {
    navigate("/products");
    window.scrollTo(0, 0);
  };

  return (
    <section className="py-24 bg-white relative overflow-hidden font-family">
      <div className="container-custom mx-auto px-6 relative z-10">

        {/* Header */}
        <div className="text-center mb-16" data-aos="fade-up">
          <span className="text-red-600 font-bold tracking-widest uppercase text-sm mb-3 block">
            Customer Favorites
          </span>
          <h2 className="text-4xl md:text-5xl font-bold  mb-6 text-blue-950">
            Best Selling <span className="text-red-600">Products</span>
          </h2>
          <p className="text-slate-600 max-w-2xl mx-auto text-lg leading-relaxed">
            Discover our most loved crackers that bring joy to thousands of
            families. Premium quality, spectacular effects, and unbeatable prices.
          </p>
        </div>

        {/* Slider */}
        <Swiper
          modules={[Pagination, Autoplay, Navigation]}
          autoplay={{ delay: 3000, disableOnInteraction: false }}
          loop={true}
          spaceBetween={30}
          slidesPerView={1}
          breakpoints={{
            640: { slidesPerView: 2 },
            1024: { slidesPerView: 4 },
          }}
          pagination={{ clickable: true, dynamicBullets: true }}
          className="pb-16 !px-4"
        >
          {bestSellers.map((product) => (
            <SwiperSlide key={product.id} className="h-auto mb-10">
              <div className="bg-white rounded-2xl overflow-hidden group hover:shadow-2xl
               transition-all duration-300 border border-slate-100 h-full flex 
               flex-col relative">

                {/* Discount */}
                <div className="absolute top-4 left-4 z-10 flex flex-col gap-2">
                  <span className="bg-white/90 backdrop-blur-sm text-blue-900 text-xs 
                    font-bold px-2 py-1 rounded-md shadow-sm border border-blue-100">
                    -{product.discount || 30}%
                  </span>
                </div>

                {/* Wishlist */}
                <button
                  onClick={() => toggleWishlist(product)}
                  className={`absolute top-4 right-4 z-10 w-9 h-9 rounded-full flex
                     items-center justify-center shadow-md transition-all duration-300 ${
                    isInWishlist(product.id)
                      ? "bg-red-50 text-red-600"
                      : "bg-white text-slate-400 hover:text-red-600 hover:bg-red-50"
                  }`}
                >
                  <Heart
                    size={18}
                    className={isInWishlist(product.id) ? "fill-current" : ""}
                  />
                </button>

                {/* Image */}
                <div className="relative h-64 overflow-hidden bg-slate-100 group">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform 
                    duration-700 group-hover:scale-110"
                  />

                  {/* Icons */}
                  <div className="absolute inset-0 bg-blue-900/20 opacity-0 
                  group-hover:opacity-100 transition-opacity duration-300 flex 
                  items-center justify-center gap-3">
                    <button
                      className="bg-white text-blue-900 w-10 h-10 rounded-full 
                      flex items-center justify-center hover:bg-blue-900 hover:text-white transition-all shadow-lg transform translate-y-4 group-hover:translate-y-0 duration-300 delay-75"
                      title="Quick View"
                       onClick={(e) => {
              e.stopPropagation();
              navigate(`/products/${product.id}`);
            }}
                    >
                      <Eye size={20} />
                    </button>
                    <button
                      onClick={() => addToCart({ ...product, qty: 1 })}
                      disabled={isInCart(product.id)}
                      className={`w-10 h-10 rounded-full flex items-center 
                        justify-center transition-all shadow-lg transform translate-y-4
                         group-hover:translate-y-0 duration-300 delay-100 ${
                        isInCart(product.id)
                          ? "bg-green-600 text-white"
                          : "bg-white text-blue-900 hover:bg-red-600 hover:text-white"
                      }`}
                      title="Add to Cart"
                    >
                      <ShoppingCart size={20} />
                    </button>
                  </div>
                </div>

                {/* Content */}
                <div className="p-5 flex flex-col flex-1">
                  <h3 className="font-bold text-blue-950 text-lg mb-2 line-clamp-2 
                  min-h-[56px] group-hover:text-red-600 transition-colors">
                    {product.name}
                  </h3>

                  <div className="mt-auto flex items-end justify-between">
                    <div>
                      <span className="text-xs text-slate-400 mb-1 block">Price</span>
                      <div className="flex items-center gap-2">
                        <span className="text-xl font-bold text-red-600">
                          ₹{product.price}
                        </span>
                        <span className="text-sm text-slate-400 line-through">
                          ₹{product.mrp}
                        </span>
                      </div>
                    </div>
                    <button
                      onClick={() => addToCart({ ...product, qty: 1 })}
                      disabled={isInCart(product.id)}
                      className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
                        isInCart(product.id)
                          ? "bg-green-100 text-green-700"
                          : "bg-slate-100 text-blue-900 hover:bg-blue-900 hover:text-white"
                      }`}
                    >
                      {isInCart(product.id) ? "Added" : "Add"}
                    </button>
                  </div>
                </div>

              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        <div className="text-center mt-8">
          <button
            onClick={goToProducts}
            className="px-8 py-3 bg-white border border-blue-900 text-blue-900 font-semibold rounded-full hover:bg-blue-900 hover:text-white transition-all shadow-sm hover:shadow-xl"
          >
            View All Best Sellers
          </button>
        </div>
      </div>
    </section>
  );
}
