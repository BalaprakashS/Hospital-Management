import { FaBars, FaUserCircle, FaSignOutAlt } from 'react-icons/fa'
import { useNavigate } from 'react-router-dom'

// Top navbar shown on dashboard pages. Accepts a title and an optional
// onMenuClick handler so the sidebar can be toggled on mobile.
export default function Navbar({ title, role, onMenuClick }) {
  const navigate = useNavigate()

  const handleLogout = () => {
    localStorage.removeItem('medcare_auth')
    navigate('/')
  }

  return (
    <header className="sticky top-0 z-30 flex items-center justify-between bg-white/90 backdrop-blur px-4 sm:px-6 py-4 border-b border-slate-200">
      <div className="flex items-center gap-3">
        {onMenuClick && (
          <button
            onClick={onMenuClick}
            className="lg:hidden text-navy text-xl p-2 rounded-lg hover:bg-mist transition-colors"
            aria-label="Toggle menu"
          >
            <FaBars />
          </button>
        )}
        <h1 className="text-lg sm:text-xl font-display font-semibold text-navy">{title}</h1>
      </div>

      <div className="flex items-center gap-4">
        <div className="hidden sm:flex items-center gap-2 text-sm text-slate-500">
          <FaUserCircle className="text-clinical text-xl" />
          <span className="capitalize">{role}</span>
        </div>
        <button
          onClick={handleLogout}
          className="flex items-center gap-2 text-sm font-semibold text-alert hover:text-alert/80 transition-colors"
        >
          <FaSignOutAlt />
          <span className="hidden sm:inline">Logout</span>
        </button>
      </div>
    </header>
  )
}
