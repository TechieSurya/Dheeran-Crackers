import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X } from "lucide-react";
import logo from "/src/assets/cracklogo.png";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  const navItems = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Products", path: "/products" },
    { name: "Contact", path: "/contact" },
  
  ];

  return (
    <header className=" w-full top-0 left-0 z-50 backdrop-blur-md bg-[#131231] border-b
     border-orange-500/20 font-family">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-4 py-2">
        
        {/* LOGO */}
        <Link to="/" className="flex items-center gap-2">
          
          <img src={logo} alt="logo" className="w-20 h-20 object-cover"/>
        </Link>

        {/* Desktop Menu */}
        <nav className="hidden md:flex gap-6">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `text-xl font-medium transition ${
                  isActive
                    ? "text-orange-400 border-b-2 border-orange-500 pb-1"
                    : "text-white hover:text-orange-400"
                }`
              }
            >
              {item.name}
            </NavLink>
          ))}
        </nav>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-white font-family"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {/* Mobile Slide Menu */}
      <div
        className={`md:hidden text-center transition-all duration-300 bg-black/70 ${
          open ? "max-h-60 py-4" : "max-h-0 overflow-hidden"
        }`}
      >
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            onClick={() => setOpen(false)}
            className={({ isActive }) =>
              `block px-4 py-2 text-sm transition ${
                isActive
                  ? "text-orange-300 font-semibold"
                  : "text-white hover:text-orange-400"
              }`
            }
          >
            {item.name}
          </NavLink>
        ))}
      </div>
    </header>
  );
};

export default Navbar;
