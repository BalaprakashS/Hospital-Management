import { useNavigate } from 'react-router-dom'
import {
  FaUserCircle,
  FaHeartbeat,
  FaCalendarAlt,
  FaClock,
  FaUserMd,
  FaSignOutAlt,
  FaTrash
} from 'react-icons/fa'
import DoctorCard from '../components/DoctorCard'
import Footer from '../components/Footer'
import { doctors } from '../data/sampleData'

export default function UserDashboard({
  appointments,
  setAppointments,
}) {
  const navigate = useNavigate()
  const auth = JSON.parse(localStorage.getItem('medcare_auth') || '{}')

  const handleLogout = () => {
    localStorage.removeItem('medcare_auth')
    navigate('/')
  }

  const handleBook = (doctor) => {
    navigate('/appointment', { state: { doctorId: doctor.id } })
  }

  // Delete Appointment
const handleDelete = (id) => {
  console.log("Delete ID:", id)
  console.log("Appointments Before Delete:", appointments)

  if (window.confirm("Are you sure you want to delete this appointment?")) {

    if (!setAppointments) {
      console.error("setAppointments is undefined")
      return
    }

    setAppointments((prev) => {
      const updatedAppointments = prev.filter(
        (appointment) => appointment.id !== id
      )

      console.log("Appointments After Delete:", updatedAppointments)

      return updatedAppointments
    })
  }
}
  return (
    <div className="min-h-screen bg-mist flex flex-col">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 px-4 sm:px-6 py-4 flex items-center justify-between sticky top-0 z-10">
        <div className="flex items-center gap-2">
          <FaHeartbeat className="text-clinical text-2xl" />
          <span className="font-display font-bold text-navy text-lg">
            MedCare+
          </span>
        </div>

        <button
          onClick={handleLogout}
          className="flex items-center gap-2 text-sm font-semibold text-alert hover:text-alert/80 transition-colors"
        >
          <FaSignOutAlt />
          Logout
        </button>
      </header>

      <main className="flex-1 max-w-6xl w-full mx-auto p-4 sm:p-6 space-y-8">
        {/* Welcome */}
        <section className="card p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center gap-6 bg-gradient-to-br from-clinical to-clinical-dark text-white">
          <div className="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center text-3xl">
            <FaUserCircle />
          </div>

          <div>
            <h1 className="text-2xl font-display font-bold">
              Welcome back!
            </h1>

            <p className="text-white/80 text-sm mt-1">
              {auth.email || 'user@gmail.com'}
            </p>

            <p className="text-white/70 text-sm mt-2 max-w-md">
              Book appointments with our specialists and keep track of your
              upcoming visits.
            </p>
          </div>
        </section>

        {/* Doctors */}
        <section>
          <div className="flex items-center gap-2 mb-4">
            <FaUserMd className="text-clinical" />
            <h2 className="text-lg font-display font-semibold text-navy">
              Available Doctors
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
            {doctors.map((doc) => (
              <DoctorCard
                key={doc.id}
                doctor={doc}
                onBook={handleBook}
              />
            ))}
          </div>
        </section>

        {/* My Appointments */}
        <section>
          <div className="flex items-center gap-2 mb-4">
            <FaCalendarAlt className="text-clinical" />
            <h2 className="text-lg font-display font-semibold text-navy">
              My Appointments
            </h2>
          </div>

          {appointments.length === 0 ? (
            <div className="card p-8 text-center text-slate-400">
              <p>You haven't booked any appointments yet.</p>

              <button
                onClick={() => navigate('/appointment')}
                className="btn-primary mt-4 text-sm"
              >
                Book Your First Appointment
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {appointments.map((a) => (
                <div key={a.id} className="card p-5">

                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-display font-semibold text-navy">
                        {a.patientName}
                      </p>

                      <span className="text-xs font-mono text-slate-400">
                        {a.id}
                      </span>
                    </div>

                    <button
                    type="button"
                    onClick={() => handleDelete(a.id)}
                    className="bg-red-500 hover:bg-red-600 text-white px-3 py-2 rounded-lg transition"
                  >
                    <FaTrash />
                  </button>
                  </div>

                  <p className="text-sm text-clinical font-medium mt-2">
                    {a.doctorName} — {a.specialty}
                  </p>

                  <div className="flex items-center gap-4 mt-3 text-sm text-slate-500">
                    <span className="flex items-center gap-1">
                      <FaCalendarAlt />
                      {a.date}
                    </span>

                    <span className="flex items-center gap-1">
                      <FaClock />
                      {a.time}
                    </span>
                  </div>

                </div>
              ))}
            </div>
          )}
        </section>
      </main>

      <Footer />
    </div>
  )
}