import {
  HomeIcon,
  CubeIcon,
  ShoppingBagIcon,
  Cog6ToothIcon,
} from "@heroicons/react/24/solid";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, PlusCircle } from "lucide-react";
import { useState } from "react";

const menus = [
  { name: "Add Product", path: "/admin-dashboard", icon: <PlusCircle  className="w-5 h-5" /> },
  { name: "Products", path: "/admin/products", icon: <CubeIcon className="w-5 h-5" /> },
  { name: "Orders Management", path: "/admin/orders", icon: <ShoppingBagIcon className="w-5 h-5" /> },
  { name: "Slider Management", path: "/admin/slider-management", icon: <Cog6ToothIcon className="w-5 h-5" /> },
];

export default function Sidebar() {
  const location = useLocation();
  const [open, setOpen] = useState(false);

  return (
    <aside className="w-64 bg-white border-r border-slate-200 text-blue-900 font-family h-screen">
      {/* Header */}
      <div className="py-6 font-bold text-xl border-b border-slate-100 flex items-center justify-between px-4">
        {/* Desktop Title always visible */}
        <span className="hidden md:flex text-blue-950">
          Crackers <span className="text-red-600">Admin</span>
        </span>

        {/* Mobile Title only when open */}
        {open && (
          <span className="md:hidden text-blue-950">
            Crackers <span className="text-red-600">Admin</span>
          </span>
        )}

        <button
          className="md:hidden text-blue-900 p-2 hover:bg-slate-50 rounded-full transition-colors"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {/* Menu */}
      <nav className="mt-6 px-4">
        {menus.map((item) => (
          <Link
            key={item.name}
            to={item.path}
            className={`flex items-center gap-3 px-5 py-3 mb-2 text-sm font-bold rounded-xl transition-all duration-300 ${
              location.pathname === item.path
                ? "bg-red-50 text-red-600 shadow-sm border border-red-100"
                : "text-slate-500 hover:bg-slate-50 hover:text-blue-900"
            }`}
          >
            {item.icon}

            {/* Always show text on Desktop, show text on Mobile only when open */}
            {(open || window.innerWidth >= 768) && item.name}
          </Link>
        ))}
      </nav>
    </aside>
  );
}
