# MedCare+ — Hospital Management System

A responsive Hospital Management System front-end built with React (Vite), React Router, and Tailwind CSS. No backend — all data lives in React state / sample arrays.

## Getting Started

```bash
npm install
npm run dev
```

Then open the printed local URL (usually `http://localhost:5173`).

To build for production:

```bash
npm run build
npm run preview
```

## Demo Credentials

| Role  | Email             | Password  |
|-------|-------------------|-----------|
| Admin | admin@gmail.com   | admin123  |
| User  | user@gmail.com    | user123   |

## Routes

- `/` — Login
- `/admin` — Admin Dashboard (patients, doctors, appointments, settings)
- `/user` — User Dashboard (browse doctors, book & view appointments)
- `/appointment` — Appointment booking form

## Project Structure

```
src/
├── assets/
├── components/       # Navbar, Sidebar, DashboardCard, DoctorCard, PatientTable, AppointmentForm, Footer
├── pages/            # Login, AdminDashboard, UserDashboard, Appointment
├── data/             # sampleData.js — seed patients, doctors, time slots
├── App.jsx           # Routes + protected-route auth guard
├── main.jsx
└── index.css
```

## Notes

- Auth is a simulated check against the two demo accounts above; the session is stored in `localStorage` under `medcare_auth`.
- Patient records, appointments, and doctor lists are held in React `useState` — refreshing the page resets any additions.
- Design theme: clinical blue (`#1E56A0`) and navy (`#0B2545`) on a soft off-white background, with a teal "pulse" accent used for the animated heartbeat line on the login screen.
