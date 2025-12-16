import {
  HomeIcon,
  CubeIcon,
  ShoppingBagIcon,
  Cog6ToothIcon,
} from "@heroicons/react/24/solid";
import { Link, useLocation } from "react-router-dom";

const menus = [
  
  {
    name: "Add Product",
    path: "/admin-dashboard",
    icon: <HomeIcon className="w-5 h-5" />,
  },
  {
    name: "Products",
    path: "/admin/products",
    icon: <CubeIcon className="w-5 h-5" />,
  },
  {
    name: "Orders Management",
    path: "/admin/orders",
    icon: <ShoppingBagIcon className="w-5 h-5" />,
  },
  {
    name: "Slider Management",
    path: "/admin/slider-management",
    icon: <Cog6ToothIcon className="w-5 h-5" />,
  },
];

export default function Sidebar() {
  const location = useLocation();

  return (
    <aside className="w-64 bg-gray-500 text-white font-family">
      <div className="text-center py-5 font-bold text-xl border-b border-gray-700">
        🎆 Crackers Admin
      </div>

      <nav className="mt-6">
        {menus.map((item) => (
          <Link
            key={item.name}
            to={item.path}
            className={`flex items-center gap-3 px-5 py-3 text-sm font-medium transition ${
              location.pathname === item.path
                ? "bg-gradient-to-r from-red-600 via-red-500 to-yellow-500 text-white"
                : "hover:bg-gray-800"
            }`}
          >
            {item.icon}
            {item.name}
          </Link>
        ))}
      </nav>
    </aside>
  );
}
