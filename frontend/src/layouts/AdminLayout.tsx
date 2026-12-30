import { ShieldCheck } from 'lucide-react'
import { Link, Outlet } from 'react-router'
import AdminSidebar from '../components/shared/AdminSidebar'
import { useAuth } from '../hooks/useAuth'

function AdminLayout() {
  const { user } = useAuth()

  return (
    <div className="min-h-screen lg:flex">
      <AdminSidebar />

      <div className="min-w-0 flex-1">
        <header className="border-b border-base-300 bg-base-100/80 backdrop-blur-xl sticky top-0 z-30 px-4 py-4 sm:px-6 lg:px-8">
          <div className="mx-auto flex max-w-[1600px] items-center justify-between gap-4">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.16em] text-slate-400">Espace administration</p>
              <p className="mt-1 text-sm font-medium text-slate-700 dark:text-slate-200">Gestion de l’hôtel</p>
            </div>
            <div className="flex items-center gap-3">
              <span className="hidden items-center gap-2 rounded-full bg-blue-50 dark:bg-blue-950/50 px-3 py-1.5 text-xs font-semibold text-blue-700 dark:text-blue-300 sm:inline-flex">
                <ShieldCheck size={14} />
                Administrateur
              </span>
              <Link
                to="/admin/profil"
                aria-label="Mon profil"
                title="Mon profil"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-900 dark:bg-blue-600 text-sm font-bold text-white transition-transform hover:scale-105"
              >
                {user?.nom?.charAt(0).toUpperCase()}
              </Link>
            </div>
          </div>
        </header>

        <main className="mx-auto max-w-[1600px] p-4 sm:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

export default AdminLayout
