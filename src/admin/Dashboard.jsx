import {
  UserGroupIcon,
  ShoppingBagIcon,
  CurrencyRupeeIcon,
  ExclamationTriangleIcon,
} from "@heroicons/react/24/solid";

const stats = [
  {
    label: "Today Orders",
    value: "120",
    icon: <ShoppingBagIcon className="w-8 h-8" />,
    color: "from-blue-500 to-cyan-500",
  },
  {
    label: "Revenue",
    value: "₹85,200",
    icon: <CurrencyRupeeIcon className="w-8 h-8" />,
    color: "from-green-500 to-emerald-500",
  },
  {
    label: "Customers",
    value: "10.2K",
    icon: <UserGroupIcon className="w-8 h-8" />,
    color: "from-purple-500 to-pink-500",
  },
  {
    label: "Low Stock Items",
    value: "14",
    icon: <ExclamationTriangleIcon className="w-8 h-8" />,
    color: "from-red-500 to-orange-500",
  },
];

export default function Dashboard() {
  return (
    <>
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Overview</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((item, i) => (
          <div
            key={i}
            className={`bg-gradient-to-r ${item.color} p-6 rounded-xl shadow 
            text-white flex items-center gap-4`}
          >
            {item.icon}
            <div>
              <p className="text-lg font-semibold">{item.value}</p>
              <p className="text-sm">{item.label}</p>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
