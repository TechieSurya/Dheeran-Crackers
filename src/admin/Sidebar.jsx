import {
  CubeIcon,
  ShoppingBagIcon,
  Cog6ToothIcon,
  HomeIcon,
} from "@heroicons/react/24/outline"; // Outline icons look cleaner
import { Link, useLocation } from "react-router-dom";
import { Menu, X, PlusCircle, LayoutDashboard } from "lucide-react";
import { useState } from "react";

const menus = [
  { name: "Add Product", path: "/admin-dashboard", icon: <PlusCircle className="w-5 h-5" /> },
  { name: "Products", path: "/admin/products", icon: <CubeIcon className="w-5 h-5" /> },
  { name: "Orders Management", path: "/admin/orders", icon: <ShoppingBagIcon className="w-5 h-5" /> },
  { name: "Slider Management", path: "/admin/slider-management", icon: <Cog6ToothIcon className="w-5 h-5" /> },
];

export default function Sidebar() {
  const location = useLocation();
  const [open, setOpen] = useState(true); // Default open for better desktop feel

  return (
    <aside
      className={`${
        open ? "w-72" : "w-20"
      } bg-slate-50 border-r border-slate-200 h-screen transition-all duration-300 ease-in-out sticky top-0 flex flex-col`}
    >
      {/* Header Section */}
      <div className="h-20 flex items-center justify-between px-6 mb-4">
        {open && (
          <div className="flex items-center gap-2 animate-in fade-in duration-500">
            <div className="w-8 h-8 bg-red-600 rounded-lg flex items-center justify-center shadow-lg shadow-red-200">
              <span className="text-white font-bold text-xl">C</span>
            </div>
            <h1 className="text-xl font-extrabold tracking-tight text-slate-800">
              Crackers <span className="text-red-600">Admin</span>
            </h1>
          </div>
        )}

        <button
          onClick={() => setOpen(!open)}
          className="p-2 rounded-xl bg-white border border-slate-200 hover:bg-slate-100 transition-colors shadow-sm"
        >
          {open ? <X size={20} className="text-slate-600" /> : <Menu size={20} className="text-slate-600" />}
        </button>
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 px-4 space-y-2">
        {menus.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.name}
              to={item.path}
              className={`
                relative flex items-center gap-4 px-4 py-3.5 rounded-2xl transition-all duration-200 group
                ${
                  isActive
                    ? "bg-red-600 text-white shadow-lg shadow-red-200"
                    : "text-slate-500 hover:bg-white hover:text-red-600 hover:shadow-md"
                }
              `}
            >
              <div className={`${isActive ? "text-white" : "text-slate-400 group-hover:text-red-600"}`}>
                {item.icon}
              </div>

              {open && (
                <span className="font-semibold text-[15px] whitespace-nowrap animate-in slide-in-from-left-2">
                  {item.name}
                </span>
              )}

              {/* Tooltip for collapsed state */}
              {!open && (
                <div className="absolute left-16 bg-slate-800 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity z-50">
                  {item.name}
                </div>
              )}
            </Link>
          );
        })}
      </nav>

      {/* Footer / User Profile */}
      <div className="p-4 border-t border-slate-200">
        <div className={`flex items-center gap-3 p-2 rounded-2xl ${open ? "bg-white shadow-sm" : ""}`}>
          <div className="w-10 h-10 rounded-full bg-slate-200 flex-shrink-0" />
          {open && (
            <div className="overflow-hidden">
              <p className="text-sm font-bold text-slate-800 truncate">Admin User</p>
              <p className="text-xs text-slate-500 truncate">admin@crackers.com</p>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
}