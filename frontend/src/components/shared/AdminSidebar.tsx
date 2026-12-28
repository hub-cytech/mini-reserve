import { NavLink } from 'react-router'
import {
  LayoutDashboard,
  BedDouble,
  CalendarCheck,
  Users,
  UserCircle,
} from 'lucide-react'

function AdminSidebar() {
  const menuItems = [
    {
      label: 'Tableau de bord',
      path: '/admin',
      icon: LayoutDashboard,
    },
    {
      label: 'Chambres',
      path: '/admin/chambres',
      icon: BedDouble,
    },
    {
      label: 'Réservations',
      path: '/admin/reservations',
      icon: CalendarCheck,
    },
    {
      label: 'Clients',
      path: '/admin/clients',
      icon: Users,
    },
  ]

  return (
    <aside className="w-64 min-h-screen bg-white border-r border-slate-200 p-5">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-blue-600">
          RECLA
        </h1>
        <p className="text-sm text-slate-500 mt-1">
          Administration
        </p>
      </div>

      <nav className="space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon

          return (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/admin'}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                  isActive
                    ? 'bg-blue-50 text-blue-600 font-semibold'
                    : 'text-slate-600 hover:bg-slate-100'
                }`
              }
            >
              <Icon size={20} />
              <span>{item.label}</span>
            </NavLink>
          )
        })}
      </nav>

      <div className="border-t border-slate-200 mt-8 pt-5">
        <NavLink
            to="/admin/profil"
            className={({ isActive }) =>
            `flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                isActive
                ? 'bg-blue-50 text-blue-600 font-semibold'
                : 'text-slate-600 hover:bg-slate-100'
            }`
            }
        >
            <UserCircle size={20} />
            <span>Profil</span>
        </NavLink>
      </div>
    </aside>
  )
}

export default AdminSidebar