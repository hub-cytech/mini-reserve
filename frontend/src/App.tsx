import { Navigate, Route, Routes } from 'react-router'

import AdminLayout from './layouts/AdminLayout'
import ClientLayout from './layouts/ClientLayout'
import ProtectedRoute from './components/protected/ProtectedRoute'
import DashboardPage from './pages/admin/DashboardPage'
import RoomsPage from './pages/admin/RoomsPage'
import ReservationsPage from './pages/admin/ReservationsPage'
import ClientsPage from './pages/admin/ClientsPage'
import ProfilePage from './pages/admin/ProfilePage'
import StaffPage from './pages/admin/StaffPage'
import RestaurantAdminPage from './pages/admin/RestaurantAdminPage'
import LoginPage from './pages/auth/LoginPage'
import RegisterPage from './pages/auth/RegisterPage'
import HomePage from './pages/public/HomePage'
import PublicRoomsPage from './pages/public/PublicRoomsPage'
import RestaurantPage from './pages/public/RestaurantPage'
import ClientRoomsPage from './pages/client/ClientRoomsPage'
import ClientReservationsPage from './pages/client/ClientReservationsPage'
import ClientProfilePage from './pages/client/ClientProfilePage'
import ClientRestaurantPage from './pages/client/ClientRestaurantPage'

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/connexion" element={<LoginPage />} />
      <Route path="/inscription" element={<RegisterPage />} />
      <Route path="/chambres" element={<PublicRoomsPage />} />
      <Route path="/restaurant" element={<RestaurantPage />} />

      <Route element={<ProtectedRoute roles={['admin']} />}>
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<DashboardPage />} />
          <Route path="chambres" element={<RoomsPage />} />
          <Route path="reservations" element={<ReservationsPage />} />
          <Route path="clients" element={<ClientsPage />} />
          <Route path="personnel" element={<StaffPage />} />
          <Route path="restaurant" element={<RestaurantAdminPage />} />
          <Route path="profil" element={<ProfilePage />} />
        </Route>
      </Route>

      <Route element={<ProtectedRoute roles={['client']} />}>
        <Route path="/client" element={<ClientLayout />}>
          <Route index element={<Navigate to="/client/chambres" replace />} />
          <Route path="chambres" element={<ClientRoomsPage />} />
          <Route path="reservations" element={<ClientReservationsPage />} />
          <Route path="restaurant" element={<ClientRestaurantPage />} />
          <Route path="profil" element={<ClientProfilePage />} />
        </Route>
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default AppRoutes
