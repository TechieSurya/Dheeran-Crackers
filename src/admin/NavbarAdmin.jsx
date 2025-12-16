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
    <header className="h-16 bg-white shadow flex items-center justify-between px-6
    font-family py-2">
      <h2 className="font-bold text-xl text-gray-700">Dheeran Crackers</h2>

      <div className="flex items-center gap-4">
        <button
          onClick={handleLogout}
          className="bg-red-600 text-white hover:bg-gray-800 px-4 py-2 rounded-lg text-sm
          cursor-pointer"
        >
          Logout
        </button>
      </div>
    </header>
  );
}
