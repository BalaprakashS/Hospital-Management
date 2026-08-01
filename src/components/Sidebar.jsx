import { NavLink, useNavigate } from 'react-router-dom'
import {
  FaTachometerAlt, FaUserInjured, FaUserMd, FaCalendarCheck,
  FaCog, FaSignOutAlt, FaHeartbeat, FaTimes,
} from 'react-icons/fa'

const navItems = [
  { label: 'Dashboard', icon: FaTachometerAlt, section: 'dashboard' },
  { label: 'Patients', icon: FaUserInjured, section: 'patients' },
  { label: 'Doctors', icon: FaUserMd, section: 'doctors' },
  { label: 'Appointments', icon: FaCalendarCheck, section: 'appointments' },
  { label: 'Settings', icon: FaCog, section: 'settings' },
]

// Sidebar used on the Admin Dashboard. `activeSection` / `onSelect` drive an
// in-page tab switch rather than separate routes, keeping state (patients,
// search, etc.) intact as the admin moves between views.
export default function Sidebar({ activeSection, onSelect, isOpen, onClose }) {
  const navigate = useNavigate()

  const handleLogout = () => {
    localStorage.removeItem('medcare_auth')
    navigate('/')
  }

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-navy/40 z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={`fixed lg:sticky top-0 left-0 h-screen w-64 bg-navy text-white flex flex-col z-50
        transform transition-transform duration-300 ease-in-out
        ${isOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0`}
      >
        <div className="flex items-center justify-between px-6 py-5 border-b border-white/10">
          <div className="flex items-center gap-2">
            <FaHeartbeat className="text-pulse text-2xl" />
            <span className="font-display font-bold text-lg">MedCare+</span>
          </div>
          <button onClick={onClose} className="lg:hidden text-white/70 hover:text-white">
            <FaTimes />
          </button>
        </div>

        <nav className="flex-1 px-3 py-6 space-y-1">
          {navItems.map(({ label, icon: Icon, section }) => (
            <button
              key={section}
              onClick={() => { onSelect(section); onClose && onClose() }}
              className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition-colors
                ${activeSection === section
                  ? 'bg-clinical text-white shadow-card'
                  : 'text-white/70 hover:bg-white/10 hover:text-white'}`}
            >
              <Icon className="text-base" />
              {label}
            </button>
          ))}
        </nav>

        <div className="px-3 pb-6">
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium
              text-white/70 hover:bg-alert/20 hover:text-alert transition-colors"
          >
            <FaSignOutAlt />
            Logout
          </button>
        </div>
      </aside>
    </>
  )
}

export { navItems }
