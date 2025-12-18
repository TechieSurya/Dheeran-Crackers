import { useNavigate } from "react-router-dom";
import { useAuth } from "./AuthContext"; // path correct-a irukanum

export default function NavbarAdmin() {
  const navigate = useNavigate();
  const { logout } = useAuth(); // 🔑 AuthContext logout

  const handleLogout = () => {
    logout();          // 1️⃣ admin logout
    navigate("/");     // 2️⃣ home page ku redirect
  };

  return (
    <header className="h-16 bg-white border-b border-slate-100 flex items-center justify-between px-6
    font-family py-2">
      <h2 className="font-bold text-xl text-blue-950">Dashboard Overview</h2>

      <div className="flex items-center gap-4">
        <button
          onClick={handleLogout}
          className="bg-white border border-red-200 text-red-600 hover:bg-red-600 hover:text-white 
          px-4 py-2 rounded-lg text-sm font-bold transition-all shadow-sm hover:shadow-md cursor-pointer"
        >
          Logout
        </button>
      </div>
    </header>
  );
}
