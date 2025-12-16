export default function NavbarAdmin() {
  return (
    <header className="h-16 bg-white shadow flex items-center justify-between px-6">
      <h2 className="font-bold text-xl text-gray-700">Dheeran Crackers</h2>

      <div className="flex items-center gap-4">
        <button className="bg-gray-200 hover:bg-gray-300 px-4 py-2 rounded-lg text-sm">
          Logout
        </button>
      </div>
    </header>
  );
}
