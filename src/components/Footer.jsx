import { FaHeartbeat } from 'react-icons/fa'

// Simple, consistent footer used across dashboard pages
export default function Footer() {
  return (
    <footer className="mt-10 border-t border-slate-200 py-6 px-4 text-center text-sm text-slate-400">
      <div className="flex items-center justify-center gap-2">
        <FaHeartbeat className="text-clinical" />
        <span>MedCare+ Hospital Management System &copy; {new Date().getFullYear()}</span>
      </div>
      <p className="mt-1 text-xs text-slate-300">Built for demonstration purposes — no real patient data is stored.</p>
    </footer>
  )
}
