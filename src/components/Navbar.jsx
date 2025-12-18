import { useState, useEffect } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X, ShoppingCart, Heart, Search, User } from "lucide-react";
import logo from "/src/assets/cracklogo.png";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import CartPopup from "../context/CartPopup";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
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

  // close menu when route changes
  useEffect(() => {
    setOpen(false);
  }, [location]);

  return (
    <>
      <header
        className={`relative top-0 left-0 w-full z-50 transition-all duration-300 ${
          scrolled
            ? "bg-white/95 backdrop-blur-md shadow-md py-2"
            : "bg-white py-4 shadow-sm"
        }`}
      >
        <div className="container-custom mx-auto flex items-center justify-between px-4 md:px-6">
          {/* LOGO */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="relative">
              <img
                src={logo}
                alt="logo"
                className="w-14 h-14 md:w-16 md:h-16 object-contain transition-transform duration-300 group-hover:scale-105"
              />
            </div>
            <span className="text-2xl font-bold font-heading hidden sm:block text-blue-900">
              New<span className="text-red-600">Crackers</span>
            </span>
          </Link>

          {/* DESKTOP MENU */}
          <nav className="hidden md:flex gap-1 items-center bg-slate-50 px-2 py-1 rounded-full border border-slate-200">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `text-sm font-bold tracking-wide transition-all duration-300 relative px-5 py-2 rounded-full ${
                    isActive
                      ? "bg-red-600 text-white shadow-sm"
                      : "text-blue-900 hover:text-red-600 hover:bg-white"
                  }`
                }
              >
                {item.name}
              </NavLink>
            ))}
          </nav>

          {/* ICONS */}
          <div className="flex items-center gap-2 md:gap-4">
            <button className="hidden sm:flex text-blue-900 hover:text-red-600 transition-colors p-2 hover:bg-slate-50 rounded-full">
              <Search size={22} />
            </button>

            {/* Wishlist */}
            <Link
              to="/wishlist"
              className="relative text-blue-900 hover:text-red-600 transition-colors p-2 hover:bg-red-50 rounded-full group"
            >
              <Heart size={22} className="group-hover:fill-red-600 transition-all" />
              {wishlist.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-600 text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full shadow-sm border border-white">
                  {wishlist.length}
                </span>
              )}
            </Link>

            {/* Cart */}
            <button
              onClick={() => setOpenCart(true)}
              className="relative text-blue-900 hover:text-red-600 transition-colors p-2 hover:bg-slate-50 rounded-full group"
            >
              <ShoppingCart size={22} className="group-hover:fill-red-600/20 transition-all" />
              {totalQty > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-600 text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full animate-pulse shadow-sm border border-white">
                  {totalQty}
                </span>
              )}
            </button>

            {/* Account */}
            <Link
              to="/admin-login"
              className="hidden sm:flex text-blue-900 hover:text-red-600 transition-colors p-2 hover:bg-slate-50 rounded-full"
            >
              <User size={22} />
            </Link>

            {/* MOBILE MENU BUTTON */}
            <button
              className="md:hidden text-blue-900 p-2 hover:bg-slate-50 rounded-full transition-colors"
              onClick={() => setOpen(!open)}
            >
              {open ? <X size={26} /> : <Menu size={26} />}
            </button>
          </div>
        </div>

        {/* MOBILE MENU DROPDOWN */}
        <div
          className={`absolute top-full left-0 w-full bg-white z-[999] border-b border-slate-100 shadow-xl transition-all duration-300 origin-top overflow-hidden ${
            open ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <div className="flex flex-col p-6 gap-2">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `text-lg font-bold p-4 rounded-xl flex items-center justify-between transition-all ${
                    isActive
                      ? "bg-red-50 text-red-600 pl-6 border-l-4 border-red-600"
                      : "text-blue-900 hover:bg-slate-50 hover:pl-6"
                  }`
                }
              >
                {item.name}
              </NavLink>
            ))}

            {/* Buttons */}
            <div className="flex gap-4 pt-4 mt-2 border-t border-slate-100">
              <Link
                to="/account"
                onClick={() => setOpen(false)}
                className="flex-1 py-3 text-center bg-slate-50 rounded-xl text-sm font-bold text-blue-900 hover:bg-slate-100 transition-colors"
              >
                Account
              </Link>
              <Link
                to="/wishlist"
                onClick={() => setOpen(false)}
                className="flex-1 py-3 text-center bg-red-50 rounded-xl text-sm font-bold text-red-600 hover:bg-red-100 transition-colors"
              >
                Wishlist {wishlist.length > 0 && `(${wishlist.length})`}
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* CART POPUP */}
      {openCart && <CartPopup />}
    </>
  );
};

export default Navbar;
