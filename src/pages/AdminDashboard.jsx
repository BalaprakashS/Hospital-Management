import { useState, useEffect, useRef } from 'react'
import { FaUserMd, FaUserInjured, FaCalendarDay, FaBed, FaStar, FaClock, FaHospital } from 'react-icons/fa'
import Sidebar from '../components/Sidebar'
import Navbar from '../components/Navbar'
import DashboardCard from '../components/DashboardCard'
import PatientTable from '../components/PatientTable'
import Footer from '../components/Footer'
import Toast from '../components/Toast'
import usePersistentState from '../hooks/usePersistentState'
import { initialPatients, doctors, seedAppointments } from '../data/sampleData'

const sectionTitles = {
  dashboard: 'Dashboard Overview',
  patients: 'Patient Management',
  doctors: 'Doctors Directory',
  appointments: "Today's Appointments",
  settings: 'Settings',
}

// `bookings` = appointments made through the booking form (admin or user side).
// They're merged with the seeded schedule so anything booked live shows up here too.
export default function AdminDashboard({ bookings }) {
  const [activeSection, setActiveSection] = useState('dashboard')
  const [sidebarOpen, setSidebarOpen] = useState(false)
  // Persisted so patients added/edited/deleted survive a page refresh.
  const [patients, setPatients] = usePersistentState('medcare_patients', initialPatients)

  const [toast, setToast] = useState({ show: false, message: '' })
  const prevBookingCount = useRef(bookings.length)

  // Whenever a new appointment is booked (by the user or admin), surface a toast here.
  useEffect(() => {
    if (bookings.length > prevBookingCount.current) {
      const newest = bookings[0]
      setToast({
        show: true,
        message: `New appointment booked: ${newest.patientName} with ${newest.doctorName}`,
      })
      const timer = setTimeout(() => setToast({ show: false, message: '' }), 4000)
      prevBookingCount.current = bookings.length
      return () => clearTimeout(timer)
    }
    prevBookingCount.current = bookings.length
  }, [bookings])

  const addPatient = (patient) => {
    const nextId = `PT-${String(patients.length + 1).padStart(3, '0')}`
    setPatients([{ ...patient, id: nextId }, ...patients])
  }
  const updatePatient = (updated) =>
    setPatients(patients.map((p) => (p.id === updated.id ? updated : p)))
  const deletePatient = (id) =>
    setPatients(patients.filter((p) => p.id !== id))

  // Live bookings mapped into the same shape as the seeded schedule.
  const liveAppointments = bookings.map((b) => ({
    id: b.id,
    patientName: b.patientName,
    doctorName: b.doctorName,
    specialty: b.specialty,
    time: b.time,
    status: 'Confirmed',
  }))

  const todaysAppointments = [...liveAppointments, ...seedAppointments]

  const stats = [
    { icon: FaUserMd, label: 'Total Doctors', value: doctors.length, tint: 'bg-clinical' },
    { icon: FaUserInjured, label: 'Total Patients', value: patients.length, tint: 'bg-pulse' },
    { icon: FaCalendarDay, label: "Today's Appointments", value: todaysAppointments.length, tint: 'bg-caution' },
    { icon: FaBed, label: 'Available Beds', value: 100, tint: 'bg-navy' },
  ]

  return (
    <div className="min-h-screen flex bg-mist">
      <Toast show={toast.show} message={toast.message} />
      <Sidebar
        activeSection={activeSection}
        onSelect={setActiveSection}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <div className="flex-1 min-w-0 flex flex-col">
        <Navbar title={sectionTitles[activeSection]} role="Administrator" onMenuClick={() => setSidebarOpen(true)} />

        <main className="flex-1 p-4 sm:p-6 space-y-6">
          {activeSection === 'dashboard' && (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
                {stats.map((s) => <DashboardCard key={s.label} {...s} />)}
              </div>
              <PatientTable
                patients={patients.slice(0, 5)}
                onAdd={addPatient}
                onUpdate={updatePatient}
                onDelete={deletePatient}
              />
            </>
          )}

          {activeSection === 'patients' && (
            <PatientTable
              patients={patients}
              onAdd={addPatient}
              onUpdate={updatePatient}
              onDelete={deletePatient}
            />
          )}

          {activeSection === 'doctors' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
              {doctors.map((doc) => (
                <div key={doc.id} className="card p-5 flex items-center gap-4">
                  <div className={`${doc.avatarColor} text-white w-14 h-14 rounded-full flex items-center justify-center font-display font-bold text-lg shrink-0`}>
                    {doc.name.replace('Dr. ', '').split(' ').map((n) => n[0]).join('')}
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-display font-semibold text-navy truncate">{doc.name}</h3>
                    <p className="text-sm text-clinical font-medium">{doc.specialty}</p>
                    <p className="text-xs text-slate-400 mt-1">{doc.experience}</p>
                    <div className="flex items-center gap-1 text-xs text-caution mt-1">
                      <FaStar /> <span className="text-navy font-medium">{doc.rating}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeSection === 'appointments' && (
            <div className="card p-5 sm:p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-display font-semibold text-navy">Today's Schedule</h2>
                <span className="text-sm text-slate-400">{todaysAppointments.length} appointments</span>
              </div>
              <div className="space-y-3">
                {todaysAppointments.map((a, i) => (
                  <div key={a.id || i} className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 p-4 rounded-xl bg-mist border border-slate-100">
                    <div>
                      <p className="font-medium text-navy">{a.patientName}</p>
                      <p className="text-sm text-slate-500">{a.doctorName}{a.specialty ? ` — ${a.specialty}` : ''}</p>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-1.5 text-sm text-slate-500">
                        <FaClock className="text-xs" /> {a.time}
                      </div>
                      <span className={`px-2.5 py-1 rounded-full text-xs font-semibold
                        ${a.status === 'Confirmed' ? 'bg-pulse/10 text-pulse' : 'bg-caution/10 text-caution'}`}>
                        {a.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeSection === 'settings' && (
            <div className="card p-6 sm:p-8 max-w-3xl">
              <div className="flex items-center gap-2 mb-5">
                <FaHospital className="text-clinical text-xl" />
                <h2 className="text-lg font-display font-semibold text-navy">Hospital Settings</h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                <div className="sm:col-span-2">
                  <label className="text-navy font-medium">Hospital Name</label>
                  <input defaultValue="MedCare+ General Hospital" className="input-field mt-1" />
                </div>
                <div>
                  <label className="text-navy font-medium">Registration No.</label>
                  <input defaultValue="TN-HOSP-2010-4471" className="input-field mt-1" />
                </div>
                <div>
                  <label className="text-navy font-medium">Established Year</label>
                  <input defaultValue="2010" className="input-field mt-1" />
                </div>
                <div className="sm:col-span-2">
                  <label className="text-navy font-medium">Address</label>
                  <input defaultValue="14 Anna Salai, Teynampet, Chennai, Tamil Nadu 600018" className="input-field mt-1" />
                </div>
                <div>
                  <label className="text-navy font-medium">Contact Email</label>
                  <input defaultValue="contact@medcareplus.com" className="input-field mt-1" />
                </div>
                <div>
                  <label className="text-navy font-medium">Contact Phone</label>
                  <input defaultValue="+91 44 2345 6789" className="input-field mt-1" />
                </div>
                <div>
                  <label className="text-navy font-medium">Emergency Helpline</label>
                  <input defaultValue="1800-123-4567" className="input-field mt-1" />
                </div>
                <div>
                  <label className="text-navy font-medium">Website</label>
                  <input defaultValue="www.medcareplus.com" className="input-field mt-1" />
                </div>
                <div>
                  <label className="text-navy font-medium">Total Beds</label>
                  <input defaultValue="100" className="input-field mt-1" />
                </div>
                <div>
                  <label className="text-navy font-medium">Departments</label>
                  <input defaultValue="10 specialties" className="input-field mt-1" />
                </div>
                <div className="sm:col-span-2">
                  <label className="text-navy font-medium">Operating Hours</label>
                  <input defaultValue="24/7 Emergency · OPD: Mon–Sat, 8 AM – 8 PM" className="input-field mt-1" />
                </div>
                <div className="sm:col-span-2">
                  <label className="text-navy font-medium">About</label>
                  <textarea
                    rows={3}
                    defaultValue="MedCare+ General Hospital is a multi-specialty facility offering cardiology, orthopedics, neurology, pediatrics, and general medicine services with a focus on coordinated, patient-first care."
                    className="input-field mt-1 resize-none"
                  />
                </div>
              </div>

              <button className="btn-primary text-sm mt-6">Save Changes</button>
            </div>
          )}
        </main>

        <Footer />
      </div>
    </div>
  )
}
