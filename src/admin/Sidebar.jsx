import { HomeIcon, CubeIcon, ShoppingBagIcon, Cog6ToothIcon } from "@heroicons/react/24/solid";
import { Link, useLocation } from "react-router-dom";

const menus = [
  { name: "Dashboard", path: "/admin-dashboard", icon: <HomeIcon className="w-5 h-5" /> },
  { name: "Products", path: "/admin/products", icon: <CubeIcon className="w-5 h-5" /> },
  { name: "Orders", path: "/admin/orders", icon: <ShoppingBagIcon className="w-5 h-5" /> },
  { name: "Settings", path: "/admin/settings", icon: <Cog6ToothIcon className="w-5 h-5" /> },
];

export default function Sidebar() {
  const location = useLocation();

  return (
    <aside className="w-64 bg-gray-900 text-white">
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
                ? "bg-gradient-to-r from-orange-500 to-yellow-500 text-black"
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
