import { FaCheckCircle } from 'react-icons/fa'

// Small auto-dismissing notification. Render conditionally with `show`;
// the parent owns the timer that flips `show` back to false.
export default function Toast({ show, message }) {
  if (!show) return null

  return (
    <div className="fixed top-5 right-5 z-[60] animate-fadeUp">
      <div className="flex items-center gap-3 bg-navy text-white pl-4 pr-5 py-3 rounded-xl shadow-soft max-w-xs">
        <FaCheckCircle className="text-pulse text-lg shrink-0" />
        <span className="text-sm font-medium leading-snug">{message}</span>
      </div>
    </div>
  )
}
