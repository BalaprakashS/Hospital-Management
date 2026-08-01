import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { FaHeartbeat, FaArrowLeft, FaCheckCircle, FaUserMd, FaCalendarAlt, FaClock, FaPhoneAlt } from 'react-icons/fa'
import AppointmentForm from '../components/AppointmentForm'
import Footer from '../components/Footer'
import Toast from '../components/Toast'

export default function Appointment({ onBook }) {
  const navigate = useNavigate()
  const location = useLocation()
  const presetDoctorId = location.state?.doctorId

  const [confirmed, setConfirmed] = useState(null)
  const [toast, setToast] = useState({ show: false, message: '' })

  const handleBooked = (appointment) => {
    onBook(appointment)
    setConfirmed(appointment)
    setToast({ show: true, message: `Appointment booked with ${appointment.doctorName} on ${appointment.date}` })
    setTimeout(() => setToast({ show: false, message: '' }), 4000)
  }

  return (
    <div className="min-h-screen bg-mist flex flex-col">
      <Toast show={toast.show} message={toast.message} />
      <header className="bg-white border-b border-slate-200 px-4 sm:px-6 py-4 flex items-center justify-between sticky top-0 z-10">
        <div className="flex items-center gap-2">
          <FaHeartbeat className="text-clinical text-2xl" />
          <span className="font-display font-bold text-navy text-lg">MedCare+</span>
        </div>
        <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-sm font-semibold text-clinical hover:text-clinical-dark transition-colors">
          <FaArrowLeft /> Back
        </button>
      </header>

      <main className="flex-1 max-w-2xl w-full mx-auto p-4 sm:p-6">
        <h1 className="text-2xl font-display font-bold text-navy mb-1">Book an Appointment</h1>
        <p className="text-slate-500 text-sm mb-6">Fill in the details below to schedule your visit.</p>

        {confirmed ? (
          <div className="card p-6 sm:p-8 animate-fadeUp">
            <div className="flex flex-col items-center text-center">
              <div className="w-14 h-14 rounded-full bg-pulse/10 text-pulse flex items-center justify-center text-3xl mb-3">
                <FaCheckCircle />
              </div>
              <h2 className="text-xl font-display font-bold text-navy">Appointment Confirmed!</h2>
              <p className="text-slate-500 text-sm mt-1">A confirmation has been recorded for the details below.</p>
            </div>

            <div className="mt-6 divide-y divide-slate-100 border border-slate-100 rounded-xl overflow-hidden">
              <Row label="Booking ID" value={confirmed.id} />
              <Row label="Patient" value={`${confirmed.patientName}, ${confirmed.age} yrs, ${confirmed.gender}`} />
              <Row icon={<FaPhoneAlt className="text-xs" />} label="Phone" value={confirmed.phone} />
              <Row label="Condition" value={confirmed.disease} />
              <Row icon={<FaUserMd className="text-xs" />} label="Doctor" value={`${confirmed.doctorName} (${confirmed.specialty})`} />
              <Row icon={<FaCalendarAlt className="text-xs" />} label="Date" value={confirmed.date} />
              <Row icon={<FaClock className="text-xs" />} label="Time" value={confirmed.time} />
            </div>

            <div className="flex flex-col sm:flex-row gap-3 mt-6">
              <button onClick={() => setConfirmed(null)} className="btn-outline flex-1 text-sm">
                Book Another Appointment
              </button>
              <button onClick={() => navigate('/user')} className="btn-primary flex-1 text-sm">
                Go to Dashboard
              </button>
            </div>
          </div>
        ) : (
          <AppointmentForm onBooked={handleBooked} presetDoctorId={presetDoctorId} />
        )}
      </main>

      <Footer />
    </div>
  )
}

function Row({ label, value, icon }) {
  return (
    <div className="flex items-center justify-between px-4 py-3 text-sm bg-white">
      <span className="text-slate-400 flex items-center gap-1.5">{icon}{label}</span>
      <span className="text-navy font-medium text-right">{value}</span>
    </div>
  )
}
