import { Routes, Route } from 'react-router'

import AdminLayout from './layouts/AdminLayout'

import DashboardPage from './pages/admin/DashboardPage'
import RoomsPage from './pages/admin/RoomsPage'
import ReservationsPage from './pages/admin/ReservationsPage'
import ClientsPage from './pages/admin/ClientsPage'
import ProfilePage from './pages/admin/ProfilePage'

function AppRoutes() {
  return (
    <Routes>
      <Route path="/admin" element={<AdminLayout />}>

        <Route index element={<DashboardPage />} />

        <Route path="chambres" element={<RoomsPage />} />

        <Route path="reservations" element={<ReservationsPage />} />

        <Route path="clients" element={<ClientsPage />} />

        <Route path="profil" element={<ProfilePage />} />

      </Route>
    </Routes>
  )
}

export default AppRoutes