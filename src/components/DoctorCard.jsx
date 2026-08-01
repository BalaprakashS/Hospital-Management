import { FaStar, FaClock, FaCalendarPlus } from 'react-icons/fa'

// Reusable doctor profile card. onBook is called with the doctor object.
export default function DoctorCard({ doctor, onBook }) {
  const initials = doctor.name.replace('Dr. ', '').split(' ').map((n) => n[0]).join('')

  return (
    <div className="card p-5 flex flex-col hover:-translate-y-1 hover:shadow-soft transition-all duration-300">
      <div className="flex items-center gap-4">
        <div className={`${doctor.avatarColor} text-white w-14 h-14 rounded-full flex items-center justify-center font-display font-bold text-lg shrink-0`}>
          {initials}
        </div>
        <div className="min-w-0">
          <h3 className="font-display font-semibold text-navy truncate">{doctor.name}</h3>
          <p className="text-sm text-clinical font-medium">{doctor.specialty}</p>
        </div>
      </div>

      <div className="mt-4 space-y-1.5 text-sm text-slate-500">
        <p>{doctor.experience}</p>
        <div className="flex items-center gap-1.5">
          <FaClock className="text-xs" />
          <span>{doctor.available}</span>
        </div>
        <div className="flex items-center gap-1 text-caution">
          <FaStar className="text-xs" />
          <span className="text-navy font-medium">{doctor.rating}</span>
          <span className="text-slate-400">rating</span>
        </div>
      </div>

      <button
        onClick={() => onBook && onBook(doctor)}
        className="btn-primary mt-5 w-full flex items-center justify-center gap-2 text-sm"
      >
        <FaCalendarPlus />
        Book Appointment
      </button>
    </div>
  )
}
