import { NavLink, Outlet, useNavigate } from 'react-router'
import { LogOut, UserCircle } from 'lucide-react'
import { useAuth } from '../hooks/useAuth'

function ClientLayout() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = async () => {
    await logout()
    navigate('/connexion')
  }

  const links = [
    { to: '/client/chambres', label: 'Chambres' },
    { to: '/client/reservations', label: 'Mes réservations' },
    { to: '/client/restaurant', label: 'Restaurant' },
    { to: '/client/profil', label: 'Profil' },
  ]

  return (
    <div className="min-h-screen">
      <header className="border-b border-base-300 bg-base-100/80 backdrop-blur-xl sticky top-0 z-30">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
          <NavLink to="/client/chambres" className="flex items-center gap-3">
            <span className="rounded-xl bg-blue-600 dark:bg-blue-500 p-2 text-white shadow-lg shadow-blue-600/20">
              <UserCircle size={20} />
            </span>
            <span>
              <span className="block font-bold tracking-tight text-slate-950 dark:text-slate-100">RECLA</span>
              <span className="block text-xs text-slate-400">Espace client</span>
            </span>
          </NavLink>

          <div className="flex items-center gap-3">
            <div className="hidden text-right sm:block">
              <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">{user?.nom}</p>
              <p className="text-xs text-slate-400">{user?.email}</p>
            </div>
            <button onClick={handleLogout} className="inline-flex h-10 items-center gap-2 rounded-xl px-3 text-sm font-medium text-slate-500 dark:text-slate-400 transition-colors hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-slate-100" aria-label="Déconnexion">
              <LogOut size={17} />
              <span className="hidden sm:inline">Déconnexion</span>
            </button>
          </div>
        </div>

        <nav className="mx-auto flex max-w-7xl gap-2 overflow-x-auto px-4 pb-3 sm:px-6">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `shrink-0 rounded-full px-4 py-2 text-sm font-medium transition-all ${
                  isActive ? 'bg-slate-900 dark:bg-blue-600 text-white shadow-sm' : 'text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-slate-100'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>
      </header>

      <main className="mx-auto max-w-7xl p-4 py-8 sm:p-6 lg:p-8">
        <Outlet />
      </main>
    </div>
  )
}

export default ClientLayout
