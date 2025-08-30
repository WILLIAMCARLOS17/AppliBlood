
import { Outlet } from "react-router-dom";


const DashboardLayout = () => {
  return (
    <div className="flex h-screen bg-gray-100">
      <aside className="w-64 bg-gray-300 shadow-md p-4">
        <h2 className="text-xl font-bold mb-6">Mon Dashboard</h2>
        <nav className="flex flex-col gap-4">
          <a href="/tableau-de-bord" className="hover:text-red-600">
            🏠 Home
          </a>
          <a
            href="/tableau-de-bord/consultation"
            className="hover:text-red-600"
          >
            🧑‍🤝‍🧑 Patients
          </a>
          <a href="/donneurs" className="hover:text-red-600">
            💉 Donneurs
          </a>
          <a href="/hopitaux" className="hover:text-red-600">
            🏥 Hôpitaux
          </a>
        </nav>
      </aside>

      <div className="flex-1 flex flex-col">
        {/* Navbar */}
        <header className="h-16 bg-white shadow flex items-center justify-between px-6">
          <h1 className="text-lg font-semibold">Dashboard</h1>
          <div className="flex items-center gap-4">
            <span className="text-gray-600">👤 Admin</span>
            <button className="bg-red-600 text-white px-4 py-2 rounded-2xl">
              Déconnexion
            </button>
          </div>
        </header>

        {/* Page Content */}
        <main className="p-6 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
