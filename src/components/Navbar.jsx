import { useState, useEffect } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X, ShoppingCart, Heart, Search, User, ChevronRight } from "lucide-react";
import logo from "/src/assets/dheeran_logo.png";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import CartPopup from "../context/CartPopup";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const { cart, openCart, setOpenCart } = useCart();
  const { wishlist } = useWishlist();
  const location = useLocation();

  const navItems = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Products", path: "/products" },
    { name: "Contact", path: "/contact" },
  ];

  const totalQty = cart.reduce((a, b) => a + b.qty, 0);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close menu and search on route change
  useEffect(() => {
    setOpen(false);
    setSearchOpen(false);
  }, [location]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${scrolled
          ? "bg-white/80 backdrop-blur-md shadow-[0_8px_30px_rgb(0,0,0,0.04)] py-2"
          : "bg-white/90 backdrop-blur-sm shadow-sm py-3 md:py-4"
          }`}
      >
        {/* Top Gradient Line - Shimmering */}
        <div className="absolute top-0 left-0 w-full h-1.5 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-orange-500 via-red-600 to-amber-500 animate-gradient-x"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full animate-[shimmer_2s_infinite]"></div>
        </div>

        <div className="container-custom mx-auto flex items-center justify-between px-4 md:px-8 relative">

          {/* LOGO SECTION - Hidden on mobile if search is open */}
          <Link
            to="/"
            className={`flex items-center gap-2 md:gap-3 group z-50 transition-opacity duration-300 ${searchOpen ? 'opacity-0 pointer-events-none md:opacity-100 md:pointer-events-auto' : 'opacity-100'}`}
          >
            <div className={`relative transition-all duration-500 ${scrolled ? "scale-90" : "scale-100"}`}>
              {/* Logo Glow */}
              <div className="absolute inset-0 bg-red-500/10 blur-2xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <img
                src={logo}
                alt="Dheeran Crackers"
                className="w-12 h-12 md:w-20 md:h-20 object-contain relative z-10 drop-shadow-sm mix-blend-multiply transition-transform duration-500 group-hover:rotate-3"
              />
            </div>
            <div className="flex flex-col">
              <span className="text-lg md:text-2xl font-black font-heading tracking-tight leading-none text-slate-900 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-red-600 group-hover:to-orange-500 transition-all duration-300">
                DHEERAN
              </span>
              <span className="text-[0.65rem] md:text-base font-bold text-red-600 tracking-[0.2em] leading-none group-hover:tracking-[0.25em] transition-all duration-300">
                CRACKERS
              </span>
            </div>
          </Link>

          {/* DESKTOP NAV */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `px-5 py-2.5 rounded-full text-sm xl:text-base font-bold transition-all duration-300 ${isActive
                    ? "bg-red-50 text-red-600 shadow-inner shadow-red-100/50"
                    : "text-slate-600 hover:text-red-600 hover:bg-red-50/50"
                  }`
                }
              >
                {item.name}
              </NavLink>
            ))}
          </nav>

          {/* ACTIONS & ICONS */}
          <div className="flex items-center gap-1.5 md:gap-4 z-50">

            {/* Responsive Search Input */}
            <div
              className={`absolute left-0 right-0 px-4 md:static md:px-0 flex items-center transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${searchOpen ? 'z-50' : 'z-auto'}`}
            >
              <div
                className={`flex-1 flex items-center bg-slate-100 rounded-full overflow-hidden transition-all duration-500 ${searchOpen
                    ? 'w-full opacity-100 translate-y-0 shadow-lg'
                    : 'w-0 opacity-0 md:w-0 translate-y-[-10px] md:translate-y-0 pointer-events-none'
                  }`}
              >
                {searchOpen && (
                  <input
                    type="text"
                    placeholder="Search products..."
                    className="w-full h-11 md:h-10 bg-transparent border-none focus:ring-0 text-sm font-bold px-4 text-slate-700 placeholder:text-slate-400"
                    autoFocus
                  />
                )}
              </div>

              {/* Search Toggle Button */}
              {/* On mobile, this moves to the right when open to act as close button */}
              <button
                onClick={() => setSearchOpen(!searchOpen)}
                className={`w-10 h-10 md:w-11 md:h-11 flex items-center justify-center rounded-full transition-all duration-300 z-50 ${searchOpen
                    ? 'bg-slate-200 text-slate-800 rotate-90 ml-2'
                    : 'hover:bg-slate-50 text-slate-700 hover:text-red-600'
                  }`}
              >
                {searchOpen ? <X size={20} className="stroke-[3]" /> : <Search size={22} strokeWidth={2.5} />}
              </button>
            </div>


            {/* Wishlist */}
            <Link
              to="/wishlist"
              className="hidden md:flex relative w-11 h-11 items-center justify-center rounded-full hover:bg-slate-50 text-slate-700 hover:text-red-600 transition-all group"
            >
              <Heart size={22} strokeWidth={2.5} className="group-hover:scale-110 transition-transform" />
              {wishlist.length > 0 && (
                <span className="absolute top-0.5 right-0.5 w-4 h-4 bg-red-600 text-white text-[10px] font-bold flex items-center justify-center rounded-full ring-2 ring-white shadow-sm">
                  {wishlist.length}
                </span>
              )}
            </Link>

            {/* Cart */}
            <button
              onClick={() => setOpenCart(true)}
              className={`relative w-10 h-10 md:w-11 md:h-11 flex items-center justify-center rounded-full transition-all group ${searchOpen ? 'hidden md:flex' : 'flex'} hover:bg-red-50 text-slate-800 hover:text-red-600`}
            >
              <ShoppingCart size={22} strokeWidth={2.5} className="group-hover:scale-110 transition-transform" />
              {totalQty > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-gradient-to-r from-red-600 to-orange-600 text-white text-[10px] font-extrabold flex items-center justify-center rounded-full shadow-sm ring-2 ring-white animate-pulse">
                  {totalQty}
                </span>
              )}
            </button>

            {/* Account */}
            <Link
              to="/admin-login"
              className={`hidden md:flex w-11 h-11 items-center justify-center rounded-full bg-slate-100 hover:bg-slate-900 text-slate-700 hover:text-white transition-all duration-300 shadow-sm hover:shadow-md ${searchOpen ? 'hidden lg:flex' : ''}`}
            >
              <User size={22} strokeWidth={2.5} />
            </Link>

            {/* Mobile Toggle - Hidden when search is open */}
            <button
              className={`lg:hidden w-10 h-10 flex items-center justify-center rounded-full bg-slate-50 text-slate-900 hover:bg-red-50 hover:text-red-600 transition-all ${searchOpen ? 'hidden' : 'flex'}`}
              onClick={() => setOpen(true)}
            >
              <Menu size={24} strokeWidth={2.5} />
            </button>
          </div>
        </div>

        {/* MOBILE MENU DRAWER */}
        <div
          className={`fixed inset-0 bg-slate-900/60 backdrop-blur-md z-[999] transition-opacity duration-500 lg:hidden ${open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
            }`}
          onClick={() => setOpen(false)}
        />

        <div
          className={`fixed top-0 right-0 h-full w-[85%] max-w-[320px] bg-white/95 backdrop-blur-xl z-[1000] shadow-2xl transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] lg:hidden transform border-l border-white/50 ${open ? "translate-x-0" : "translate-x-full"
            }`}
        >
          {/* Drawer Header */}
          <div className="absolute top-0 w-full h-1 bg-gradient-to-r from-orange-400 via-red-500 to-amber-500"></div>

          <div className="p-6 flex items-center justify-between border-b border-slate-100/80 bg-slate-50/50">
            <div>
              <span className="font-heading font-black text-2xl text-slate-900 tracking-tight">MENU</span>
            </div>
            <button
              onClick={() => setOpen(false)}
              className="w-10 h-10 flex items-center justify-center rounded-full bg-white border border-slate-100 text-slate-500 hover:text-red-600 hover:border-red-200 hover:bg-red-50 transition-all shadow-sm active:scale-90"
            >
              <X size={20} />
            </button>
          </div>

          {/* Drawer Links */}
          <div className="flex-1 overflow-y-auto p-4 space-y-2">
            {navItems.map((item, index) => (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={() => setOpen(false)}
                style={{ transitionDelay: `${index * 50}ms`, opacity: open ? 1 : 0, transform: open ? 'translateX(0)' : 'translateX(10px)' }}
                className={({ isActive }) =>
                  `flex items-center justify-between p-4 rounded-2xl transition-all duration-500 ${isActive
                    ? "bg-gradient-to-r from-red-50 to-white border border-red-100 text-red-600 shadow-sm"
                    : "text-slate-600 hover:bg-slate-50 hover:text-slate-900 hover:pl-6 border border-transparent"
                  }`
                }
              >
                <span className="font-bold text-[16px] tracking-wide">{item.name}</span>
                {item.path === location.pathname ? (
                  <div className="w-2 h-2 rounded-full bg-red-600 shadow-[0_0_10px_rgba(220,38,38,0.5)]"></div>
                ) : (
                  <ChevronRight size={18} className="text-slate-300" />
                )}
              </NavLink>
            ))}

            <div className="my-6 border-t border-slate-100 mx-2"></div>

            <div className="grid grid-cols-2 gap-3 px-1">
              <Link
                to="/wishlist"
                onClick={() => setOpen(false)}
                className="flex flex-col items-center justify-center gap-3 p-5 rounded-2xl bg-white border border-slate-100 hover:border-red-200 hover:bg-red-50/50 hover:shadow-md transition-all group"
              >
                <div className="w-10 h-10 rounded-full bg-red-50 flex items-center justify-center text-red-500 group-hover:bg-red-500 group-hover:text-white transition-colors">
                  <Heart size={20} className="fill-current" />
                </div>
                <span className="text-xs font-bold text-slate-600 group-hover:text-red-600">Wishlist ({wishlist.length})</span>
              </Link>
              <Link
                to="/admin-login"
                onClick={() => setOpen(false)}
                className="flex flex-col items-center justify-center gap-3 p-5 rounded-2xl bg-white border border-slate-100 hover:border-blue-200 hover:bg-blue-50/50 hover:shadow-md transition-all group"
              >
                <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-blue-500 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                  <User size={20} />
                </div>
                <span className="text-xs font-bold text-slate-600 group-hover:text-blue-600">Account</span>
              </Link>
            </div>
          </div>

          {/* Drawer Footer */}
          <div className="p-4 bg-white/50 backdrop-blur-sm border-t border-slate-100">
            <button
              onClick={() => setOpenCart(true)}
              className="w-full flex items-center justify-between px-6 py-4 rounded-2xl bg-slate-900 text-white shadow-lg shadow-slate-200 hover:bg-slate-800 hover:scale-[1.02] transition-all active:scale-95 group"
            >
              <span className="font-bold flex items-center gap-3">
                <ShoppingCart size={20} />
                Go to Cart
              </span>
              <span className="bg-white/20 px-3 py-1 rounded-lg text-xs font-bold group-hover:bg-white/30 transition-colors">
                {totalQty} Items
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* CART POPUP */}
      {openCart && <CartPopup />}
    </>
  );
};

export default Navbar;
