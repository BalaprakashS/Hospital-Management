import { useState } from 'react'
import { FaSearch, FaEdit, FaTrashAlt, FaPlus, FaSave, FaTimes } from 'react-icons/fa'
import { doctors } from '../data/sampleData'

const statusStyles = {
  Admitted: 'bg-alert/10 text-alert',
  Discharged: 'bg-pulse/10 text-pulse',
  'Under Treatment': 'bg-caution/10 text-caution',
}

const emptyPatient = { name: '', age: '', gender: 'Male', disease: '', doctor: '', status: 'Admitted' }

// Patient records table with client-side search, add, inline-edit, delete.
// All data lives in the parent's useState — this component is presentational + form logic.
export default function PatientTable({ patients, onAdd, onUpdate, onDelete }) {
  const [query, setQuery] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [form, setForm] = useState(emptyPatient)

  const filtered = patients.filter((p) =>
    [p.name, p.id, p.disease, p.doctor, p.status].join(' ').toLowerCase().includes(query.toLowerCase())
  )

  const startAdd = () => {
    setForm(emptyPatient)
    setEditingId(null)
    setShowForm(true)
  }

  const startEdit = (patient) => {
    setForm(patient)
    setEditingId(patient.id)
    setShowForm(true)
  }

  const cancelForm = () => {
    setShowForm(false)
    setEditingId(null)
    setForm(emptyPatient)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.name || !form.age || !form.disease || !form.doctor) return

    if (editingId) {
      onUpdate({ ...form, id: editingId, age: Number(form.age) })
    } else {
      onAdd({ ...form, age: Number(form.age) })
    }
    cancelForm()
  }

  return (
    <div className="card p-5 sm:p-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5">
        <h2 className="text-lg font-display font-semibold text-navy">Patient Records</h2>
        <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
          <div className="relative">
            <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search patients..."
              className="input-field pl-9 py-2 text-sm w-full sm:w-56"
            />
          </div>
          <button onClick={startAdd} className="btn-primary flex items-center justify-center gap-2 text-sm whitespace-nowrap">
            <FaPlus className="text-xs" /> Add Patient
          </button>
        </div>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="mb-6 p-4 rounded-xl bg-mist border border-slate-200 grid grid-cols-1 sm:grid-cols-3 gap-3 animate-fadeUp">
          <input required placeholder="Full name" value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })} className="input-field text-sm" />
          <input required type="number" min="0" placeholder="Age" value={form.age}
            onChange={(e) => setForm({ ...form, age: e.target.value })} className="input-field text-sm" />
          <select value={form.gender} onChange={(e) => setForm({ ...form, gender: e.target.value })} className="input-field text-sm">
            <option>Male</option>
            <option>Female</option>
            <option>Other</option>
          </select>
          <input required placeholder="Disease / condition" value={form.disease}
            onChange={(e) => setForm({ ...form, disease: e.target.value })} className="input-field text-sm sm:col-span-2" />
          <select required value={form.doctor} onChange={(e) => setForm({ ...form, doctor: e.target.value })} className="input-field text-sm">
            <option value="">Select attending doctor</option>
            {doctors.map((d) => (
              <option key={d.id} value={d.name}>{d.name} — {d.specialty}</option>
            ))}
          </select>
          <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })} className="input-field text-sm">
            <option>Admitted</option>
            <option>Under Treatment</option>
            <option>Discharged</option>
          </select>
          <div className="flex gap-2 sm:col-span-2">
            <button type="submit" className="btn-primary flex items-center gap-2 text-sm">
              <FaSave className="text-xs" /> {editingId ? 'Save Changes' : 'Add Patient'}
            </button>
            <button type="button" onClick={cancelForm} className="btn-outline flex items-center gap-2 text-sm">
              <FaTimes className="text-xs" /> Cancel
            </button>
          </div>
        </form>
      )}

      <div className="overflow-x-auto -mx-2">
        <table className="w-full text-sm min-w-[720px]">
          <thead>
            <tr className="text-left text-slate-400 border-b border-slate-200">
              <th className="py-3 px-2 font-medium">ID</th>
              <th className="py-3 px-2 font-medium">Name</th>
              <th className="py-3 px-2 font-medium">Age</th>
              <th className="py-3 px-2 font-medium">Gender</th>
              <th className="py-3 px-2 font-medium">Disease</th>
              <th className="py-3 px-2 font-medium">Doctor</th>
              <th className="py-3 px-2 font-medium">Status</th>
              <th className="py-3 px-2 font-medium text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((p) => (
              <tr key={p.id} className="border-b border-slate-100 hover:bg-mist/60 transition-colors">
                <td className="py-3 px-2 text-slate-500 font-mono text-xs">{p.id}</td>
                <td className="py-3 px-2 font-medium text-navy">{p.name}</td>
                <td className="py-3 px-2">{p.age}</td>
                <td className="py-3 px-2">{p.gender}</td>
                <td className="py-3 px-2">{p.disease}</td>
                <td className="py-3 px-2">{p.doctor}</td>
                <td className="py-3 px-2">
                  <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${statusStyles[p.status] || 'bg-slate-100 text-slate-500'}`}>
                    {p.status}
                  </span>
                </td>
                <td className="py-3 px-2">
                  <div className="flex justify-end gap-2">
                    <button onClick={() => startEdit(p)} className="p-2 rounded-lg text-clinical hover:bg-clinical/10 transition-colors" aria-label="Edit patient">
                      <FaEdit />
                    </button>
                    <button onClick={() => onDelete(p.id)} className="p-2 rounded-lg text-alert hover:bg-alert/10 transition-colors" aria-label="Delete patient">
                      <FaTrashAlt />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={8} className="text-center py-8 text-slate-400">No patients match your search.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}
