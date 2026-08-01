import { useState } from 'react'
import { FaCalendarCheck } from 'react-icons/fa'
import { doctors, timeSlots } from '../data/sampleData'

const initialForm = {
  patientName: '', age: '', gender: 'Male', phone: '',
  disease: '', doctorId: '', date: '', time: '',
}

// Appointment booking form with validation. Calls onBooked(appointment) once
// the form passes validation, letting the parent page show a confirmation.
export default function AppointmentForm({ onBooked, presetDoctorId }) {
  const [form, setForm] = useState({ ...initialForm, doctorId: presetDoctorId || '' })
  const [errors, setErrors] = useState({})

  const today = new Date().toISOString().split('T')[0]

  const validate = () => {
    const next = {}
    if (!form.patientName.trim()) next.patientName = 'Patient name is required.'
    if (!form.age || form.age <= 0 || form.age > 120) next.age = 'Enter a valid age.'
    if (!/^\d{10}$/.test(form.phone.replace(/\D/g, ''))) next.phone = 'Enter a valid 10-digit phone number.'
    if (!form.disease.trim()) next.disease = 'Please describe the condition.'
    if (!form.doctorId) next.doctorId = 'Please select a doctor.'
    if (!form.date) next.date = 'Please choose a date.'
    else if (form.date < today) next.date = 'Date cannot be in the past.'
    if (!form.time) next.time = 'Please choose a time slot.'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const handleChange = (field) => (e) => setForm({ ...form, [field]: e.target.value })

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!validate()) return

    const doctor = doctors.find((d) => d.id === form.doctorId)
    const appointment = {
      id: `AP-${Date.now().toString().slice(-6)}`,
      ...form,
      age: Number(form.age),
      doctorName: doctor?.name,
      specialty: doctor?.specialty,
      bookedAt: new Date().toLocaleString(),
    }
    onBooked(appointment)
    setForm({ ...initialForm, doctorId: presetDoctorId || '' })
    setErrors({})
  }

  const fieldError = (field) =>
    errors[field] && <p className="text-alert text-xs mt-1">{errors[field]}</p>

  return (
    <form onSubmit={handleSubmit} noValidate className="card p-6 space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="text-sm font-medium text-navy">Patient Name</label>
          <input value={form.patientName} onChange={handleChange('patientName')}
            className="input-field mt-1" placeholder="e.g. Kavya Suresh" />
          {fieldError('patientName')}
        </div>
        <div>
          <label className="text-sm font-medium text-navy">Age</label>
          <input type="number" min="0" max="120" value={form.age} onChange={handleChange('age')}
            className="input-field mt-1" placeholder="e.g. 34" />
          {fieldError('age')}
        </div>
        <div>
          <label className="text-sm font-medium text-navy">Gender</label>
          <select value={form.gender} onChange={handleChange('gender')} className="input-field mt-1">
            <option>Male</option>
            <option>Female</option>
            <option>Other</option>
          </select>
        </div>
        <div>
          <label className="text-sm font-medium text-navy">Phone Number</label>
          <input value={form.phone} onChange={handleChange('phone')}
            className="input-field mt-1" placeholder="e.g. 9876543210" />
          {fieldError('phone')}
        </div>
        <div className="sm:col-span-2">
          <label className="text-sm font-medium text-navy">Disease / Reason for Visit</label>
          <input value={form.disease} onChange={handleChange('disease')}
            className="input-field mt-1" placeholder="e.g. Persistent headache" />
          {fieldError('disease')}
        </div>
        <div>
          <label className="text-sm font-medium text-navy">Select Doctor</label>
          <select value={form.doctorId} onChange={handleChange('doctorId')} className="input-field mt-1">
            <option value="">Choose a doctor</option>
            {doctors.map((d) => (
              <option key={d.id} value={d.id}>{d.name} — {d.specialty}</option>
            ))}
          </select>
          {fieldError('doctorId')}
        </div>
        <div>
          <label className="text-sm font-medium text-navy">Appointment Date</label>
          <input type="date" min={today} value={form.date} onChange={handleChange('date')}
            className="input-field mt-1" />
          {fieldError('date')}
        </div>
        <div className="sm:col-span-2">
          <label className="text-sm font-medium text-navy">Time Slot</label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mt-1">
            {timeSlots.map((slot) => (
              <button
                type="button"
                key={slot}
                onClick={() => setForm({ ...form, time: slot })}
                className={`text-sm py-2 rounded-xl border transition-colors
                  ${form.time === slot
                    ? 'bg-clinical text-white border-clinical'
                    : 'border-slate-200 text-slate-600 hover:border-clinical/50'}`}
              >
                {slot}
              </button>
            ))}
          </div>
          {fieldError('time')}
        </div>
      </div>

      <button type="submit" className="btn-primary w-full flex items-center justify-center gap-2">
        <FaCalendarCheck />
        Submit Appointment
      </button>
    </form>
  )
}
