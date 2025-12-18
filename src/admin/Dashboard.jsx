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
      <h1 className="text-3xl font-bold text-blue-950 mb-6">Overview</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((item, i) => (
          <div
            key={i}
            className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-all
            flex items-center gap-4 group"
          >
            <div className={`p-4 rounded-xl bg-slate-50 text-blue-900 group-hover:scale-110 transition-transform duration-300`}>
              {item.icon}
            </div>
            <div>
              <p className="text-2xl font-bold text-blue-950">{item.value}</p>
              <p className="text-sm font-medium text-slate-500">{item.label}</p>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
