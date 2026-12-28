import AdminSidebar from '../components/shared/AdminSidebar'
import { Outlet } from 'react-router'

function AdminLayout() {
  return (
    <div className="min-h-screen bg-slate-100 flex">

      <AdminSidebar />

      <div className="flex-1 min-w-0">

        <header className="bg-white h-16 px-8 flex items-center justify-between border-b border-slate-200">
          <h2 className="text-lg font-semibold text-slate-800">
            Administration
          </h2>

          <div className="text-sm text-slate-500">
            Espace administrateur
          </div>
        </header>

        <main className="p-8">
          <Outlet />
        </main>

      </div>
    </div>
  )
}

export default AdminLayout