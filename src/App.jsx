import { Routes, Route, Navigate } from 'react-router-dom'
import Login from './pages/Login'
import AdminDashboard from './pages/AdminDashboard'
import UserDashboard from './pages/UserDashboard'
import Appointment from './pages/Appointment'
import usePersistentState from './hooks/usePersistentState'

// Protected Route
function ProtectedRoute({ role, children }) {
  const auth = JSON.parse(localStorage.getItem('medcare_auth') || 'null')

  if (!auth) return <Navigate to="/" replace />
  if (role && auth.role !== role) return <Navigate to="/" replace />

  return children
}

export default function App() {
  // Store appointments in localStorage
  const [appointments, setAppointments] = usePersistentState(
    'medcare_bookings',
    []
  )

  // Add new appointment
  const addAppointment = (appointment) => {
    setAppointments((prev) => [appointment, ...prev])
  }

  return (
    <Routes>
      {/* Login */}
      <Route path="/" element={<Login />} />

      {/* Admin Dashboard */}
      <Route
        path="/admin"
        element={
          <ProtectedRoute role="admin">
            <AdminDashboard bookings={appointments} />
          </ProtectedRoute>
        }
      />

      {/* User Dashboard */}
      <Route
        path="/user"
        element={
          <ProtectedRoute role="user">
            <UserDashboard
              appointments={appointments}
              setAppointments={setAppointments}
            />
          </ProtectedRoute>
        }
      />

      {/* Appointment Page */}
      <Route
        path="/appointment"
        element={
          <ProtectedRoute>
            <Appointment onBook={addAppointment} />
          </ProtectedRoute>
        }
      />

      {/* Invalid Route */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}