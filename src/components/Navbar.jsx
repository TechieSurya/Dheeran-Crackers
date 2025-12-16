import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X, ShoppingCart } from "lucide-react";
import logo from "/src/assets/cracklogo.png";
import { useCart } from "../context/CartContext";
import CartPopup from "../context/CartPopup";


const Navbar = () => {
  const [open, setOpen] = useState(false);
  const { cart, openCart, setOpenCart } = useCart();

  const navItems = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Products", path: "/products" },
    { name: "Contact", path: "/contact" },
  ];

  const totalQty = cart.reduce((a, b) => a + b.qty, 0);

  return (
    <>
      <header className="w-full z-50 backdrop-blur-md bg-[#131231] 
      border-b border-orange-500/20 font-family">
        <div className="max-w-7xl mx-auto flex items-center justify-between px-4 py-2">
          
          {/* LOGO */}
          <Link to="/" className="flex items-center gap-2">
            <img src={logo} alt="logo" className="w-20 h-20 object-cover" />
          </Link>

          {/* DESKTOP MENU */}
          <nav className="hidden md:flex gap-6 items-center">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `text-xl font-medium ${
                    isActive
                      ? "text-orange-400 border-b-2 border-orange-500"
                      : "text-white hover:text-orange-400"
                  }`
                }
              >
                {item.name}
              </NavLink>
            ))}

            {/* CART ICON */}
            <button
              onClick={() => setOpenCart(true)}
              className="relative"
            >
              <ShoppingCart size={28} className="text-white" />
              {totalQty > 0 && (
                <span className="absolute -top-2 -right-2 bg-orange-500 text-xs 
                px-2 rounded-full">
                  {totalQty}
                </span>
              )}
            </button>
          </nav>

          {/* MOBILE MENU BTN */}
          <button
            className="md:hidden text-white"
            onClick={() => setOpen(!open)}
          >
            {open ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </header>

      {/* CART POPUP */}
      {openCart && <CartPopup />}
    </>
  );
};

export default Navbar;
