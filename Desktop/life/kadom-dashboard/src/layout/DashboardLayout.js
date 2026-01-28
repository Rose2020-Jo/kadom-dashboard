export default function DashboardLayout({ children }) {
  return (
    <div className="flex h-screen bg-gray-100">

      {/* Sidebar */}
      <aside className="w-64 bg-white shadow-md p-6">
        <h2 className="text-2xl font-bold text-orange-500 mb-8">Kadom</h2>

        <nav className="flex flex-col gap-4">
          <button onClick={() => window.setPage("create")} className="text-left text-gray-700 hover:text-orange-500">
            Créer une carte
          </button>

          <button onClick={() => window.setPage("list")} className="text-left text-gray-700 hover:text-orange-500">
            Liste des cartes
          </button>

          <button onClick={() => window.setPage("check")} className="text-left text-gray-700 hover:text-orange-500">
            Vérifier un code
          </button>

          <button onClick={() => window.setPage("use")} className="text-left text-gray-700 hover:text-orange-500">
            Utiliser une carte
          </button>
        </nav>
      </aside>

      {/* Main content */}
      <main className="flex-1 p-10">
        {children}
      </main>
    </div>
  );
}
