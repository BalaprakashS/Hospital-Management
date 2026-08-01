// Sample in-memory data — no backend/database required.
// In a real app this would come from an API; here it seeds React state.

export const doctors = [
  { id: 'DR-01', name: 'Dr. Anita Sharma', specialty: 'Cardiologist', experience: '14 yrs experience', rating: 4.9, avatarColor: 'bg-clinical', available: 'Mon - Fri, 9 AM - 4 PM' },
  { id: 'DR-02', name: 'Dr. Rohan Mehta', specialty: 'Endocrinologist', experience: '10 yrs experience', rating: 4.8, avatarColor: 'bg-pulse', available: 'Mon - Sat, 10 AM - 6 PM' },
  { id: 'DR-03', name: 'Dr. Sameer Khan', specialty: 'Orthopedic Surgeon', experience: '12 yrs experience', rating: 4.7, avatarColor: 'bg-navy', available: 'Tue - Sat, 11 AM - 5 PM' },
  { id: 'DR-04', name: 'Dr. Neha Verma', specialty: 'General Physician', experience: '8 yrs experience', rating: 4.9, avatarColor: 'bg-caution', available: 'Mon - Fri, 8 AM - 2 PM' },
  { id: 'DR-05', name: 'Dr. Kavitha Pillai', specialty: 'Pediatrician', experience: '11 yrs experience', rating: 4.9, avatarColor: 'bg-clinical-dark', available: 'Mon - Sat, 9 AM - 3 PM' },
  { id: 'DR-06', name: 'Dr. Vikram Rao', specialty: 'Dermatologist', experience: '9 yrs experience', rating: 4.6, avatarColor: 'bg-pulse', available: 'Wed - Sun, 12 PM - 6 PM' },
  { id: 'DR-07', name: 'Dr. Fatima Ansari', specialty: 'Neurologist', experience: '15 yrs experience', rating: 4.8, avatarColor: 'bg-navy', available: 'Mon - Thu, 10 AM - 4 PM' },
  { id: 'DR-08', name: 'Dr. Suresh Babu', specialty: 'ENT Specialist', experience: '7 yrs experience', rating: 4.5, avatarColor: 'bg-caution', available: 'Tue - Sat, 9 AM - 1 PM' },
  { id: 'DR-09', name: 'Dr. Lakshmi Menon', specialty: 'Gynecologist', experience: '13 yrs experience', rating: 4.9, avatarColor: 'bg-clinical', available: 'Mon - Fri, 11 AM - 5 PM' },
  { id: 'DR-10', name: 'Dr. Arvind Nair', specialty: 'Psychiatrist', experience: '10 yrs experience', rating: 4.7, avatarColor: 'bg-clinical-dark', available: 'Mon - Sat, 1 PM - 7 PM' },
]

export const timeSlots = [
  '09:00 AM', '10:00 AM', '11:00 AM', '12:00 PM',
  '02:00 PM', '03:00 PM', '04:00 PM', '05:00 PM',
]

const firstNames = [
  'Ravi', 'Meena', 'Arjun', 'Priya', 'Karthik', 'Sowmya', 'Vijay', 'Anjali', 'Suresh', 'Divya',
  'Kiran', 'Lakshmi', 'Manoj', 'Nisha', 'Prakash', 'Radha', 'Sanjay', 'Tara', 'Uday', 'Vidya',
  'Ajay', 'Bhavna', 'Chandran', 'Deepa', 'Elango', 'Farida', 'Gopal', 'Hema', 'Inbam', 'Jaya',
  'Kalyan', 'Latha', 'Mahesh', 'Nandini', 'Om', 'Pooja', 'Rajesh', 'Sneha', 'Tarun', 'Uma',
  'Varun', 'Yamini', 'Zaid', 'Anitha', 'Balaji', 'Chitra', 'Dinesh', 'Esha', 'Ganesh', 'Harini',
]
const lastNames = [
  'Kumar', 'Iyer', 'Nair', 'Das', 'Raja', 'Reddy', 'Pillai', 'Menon', 'Rao', 'Verma',
  'Sharma', 'Gupta', 'Krishnan', 'Subramaniam', 'Bose', 'Chatterjee', 'Desai', 'Fernandes', 'Ghosh', 'Hegde',
]
const diseases = [
  'Hypertension', 'Diabetes Type 2', 'Fracture - Left Arm', 'Cardiac Arrhythmia', 'Viral Fever',
  'Migraine', 'Asthma', 'Skin Allergy', 'Thyroid Disorder', 'Chronic Back Pain',
  'Pneumonia', 'Gastritis', 'Kidney Stones', 'Anemia', 'Post-Surgical Recovery',
]
const statuses = ['Admitted', 'Under Treatment', 'Discharged']

function generatePatients(count) {
  const list = []
  for (let i = 0; i < count; i++) {
    const first = firstNames[i % firstNames.length]
    const last = lastNames[(i * 3) % lastNames.length]
    const doctor = doctors[i % doctors.length]
    list.push({
      id: `PT-${String(i + 1).padStart(3, '0')}`,
      name: `${first} ${last}`,
      age: 18 + ((i * 7) % 65),
      gender: i % 2 === 0 ? 'Male' : 'Female',
      disease: diseases[i % diseases.length],
      doctor: doctor.name,
      status: statuses[i % statuses.length],
    })
  }
  return list
}

export const initialPatients = generatePatients(50)

// One scheduled appointment per doctor, forming the baseline "Today's Schedule".
export const seedAppointments = doctors.map((doc, i) => ({
  id: `SEED-${doc.id}`,
  patientName: initialPatients[i]?.name || `Patient ${i + 1}`,
  doctorName: doc.name,
  specialty: doc.specialty,
  time: timeSlots[i % timeSlots.length],
  status: i % 3 === 2 ? 'Waiting' : 'Confirmed',
}))
