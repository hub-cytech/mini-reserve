import { Link, NavLink, useNavigate } from 'react-router'
import {
  LayoutDashboard,
  BedDouble,
  CalendarCheck,
  Users,
  UserCircle,
  Briefcase,
  Utensils,
  LogOut,
} from 'lucide-react'
import { useAuth } from '../../hooks/useAuth'

function AdminSidebar() {
  const { logout } = useAuth()
  const navigate = useNavigate()

  const menuItems = [
    { label: 'Tableau de bord', path: '/admin', icon: LayoutDashboard },
    { label: 'Chambres', path: '/admin/chambres', icon: BedDouble },
    { label: 'Réservations', path: '/admin/reservations', icon: CalendarCheck },
    { label: 'Clients', path: '/admin/clients', icon: Users },
    { label: 'Personnel', path: '/admin/personnel', icon: Briefcase },
    { label: 'Restaurant', path: '/admin/restaurant', icon: Utensils },
  ]

  const handleLogout = async () => {
    await logout()
    navigate('/connexion')
  }

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `flex shrink-0 items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-all ${
      isActive
        ? 'bg-blue-600 dark:bg-blue-500 text-white shadow-lg shadow-blue-600/20'
        : 'text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-slate-100'
    }`

  return (
    <aside className="w-full shrink-0 border-b border-slate-200/80 dark:border-slate-700/80 bg-white/90 dark:bg-slate-900/90 lg:sticky lg:top-0 lg:flex lg:h-screen lg:w-72 lg:flex-col lg:border-b-0 lg:border-r">
      <div className="flex shrink-0 items-center justify-between p-5 lg:block">
        <Link to="/admin" aria-label="Tableau de bord" className="flex items-center gap-3">
          <div className="rounded-2xl bg-blue-600 dark:bg-blue-500 p-2.5 text-white shadow-lg shadow-blue-600/20">
            <BedDouble size={22} />
          </div>
          <div>
            <p className="text-lg font-bold tracking-tight text-slate-950 dark:text-slate-100">RECLA</p>
            <p className="text-xs text-slate-400">Administration</p>
          </div>
        </Link>
      </div>

      <div className="mx-5 mb-4 border-t border-slate-200/70 dark:border-slate-700/70" aria-hidden="true" />

      <nav className="flex gap-2 overflow-x-auto px-4 pb-4 lg:min-h-0 lg:flex-1 lg:flex-col lg:overflow-x-hidden lg:overflow-y-auto lg:pb-0">
        {menuItems.map((item) => {
          const Icon = item.icon
          return (
            <NavLink key={item.path} to={item.path} end={item.path === '/admin'} className={linkClass}>
              <Icon size={18} strokeWidth={1.8} />
              <span>{item.label}</span>
            </NavLink>
          )
        })}
      </nav>

      <div className="hidden shrink-0 border-t border-slate-100 dark:border-slate-800 p-4 lg:block">
        <NavLink to="/admin/profil" className={linkClass}>
          <UserCircle size={18} />
          <span>Mon profil</span>
        </NavLink>
        <button onClick={handleLogout} className="mt-1 flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-slate-500 dark:text-slate-400 transition-colors hover:bg-red-50 dark:hover:bg-red-950/50 hover:text-red-600 dark:hover:text-red-400">
          <LogOut size={18} />
          <span>Déconnexion</span>
        </button>
      </div>

      <div className="flex gap-2 px-4 pb-4 lg:hidden">
        <NavLink to="/admin/profil" className="btn btn-ghost btn-sm flex-1">Profil</NavLink>
        <button onClick={handleLogout} className="btn btn-ghost btn-sm flex-1">Déconnexion</button>
      </div>
    </aside>
  )
}

export default AdminSidebar
