import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Landing from './pages/Landing'
import About from './pages/About'
import Contact from './pages/Contact'
import Login from './pages/Login'
import Register from './pages/Register'

// Patient Pages
import PatientDashboard from './pages/patient/PatientDashboard'
import FindDoctors from './pages/patient/FindDoctors'
import PatientAppointments from './pages/patient/PatientAppointments'
import MedicalRecords from './pages/patient/MedicalRecords'

// Doctor Pages
import DoctorDashboard from './pages/doctor/DoctorDashboard'

// Admin Pages
import AdminDashboard from './pages/admin/AdminDashboard'

// Patient Pages
import PatientProfile from './pages/patient/PatientProfile'

// Doctor Pages
import DoctorProfile from './pages/doctor/DoctorProfile'

// Doctor Pages
import DoctorAppointments from './pages/doctor/DoctorAppointments'
import Schedule from './pages/doctor/Schedule'
import Patients from './pages/doctor/Patients'
import Earnings from './pages/doctor/Earnings'

// Admin Pages
import UserManagement from './pages/admin/UserManagement'

// Admin Pages
import DoctorManagement from './pages/admin/DoctorManagement'
import AdminAppointments from './pages/admin/AdminAppointments'
import Reports from './pages/admin/Reports'
import AdminProfile from './pages/admin/AdminProfile'

function App() {
  return (
    <Router>
        <div className="min-h-screen flex flex-col">
          <Navbar />
          <main className="flex-grow">
            <Routes>
              {/* Public Routes */}
              <Route path="/" element={<Landing />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              
              {/* Patient Routes */}
              <Route path="/patient/dashboard" element={<PatientDashboard />} />
              <Route path="/patient/doctors" element={<FindDoctors />} />
              <Route path="/patient/appointments" element={<PatientAppointments />} />
              <Route path="/patient/records" element={<MedicalRecords />} />
              <Route path="/patient/profile" element={<PatientProfile />} />
              
              {/* Doctor Routes */}
              <Route path="/doctor/dashboard" element={<DoctorDashboard />} />
              <Route path="/doctor/appointments" element={<DoctorAppointments />} />
              <Route path="/doctor/schedule" element={<Schedule />} />
              <Route path="/doctor/patients" element={<Patients />} />
              <Route path="/doctor/earnings" element={<Earnings />} />
              <Route path="/doctor/profile" element={<DoctorProfile />} />
              
              {/* Admin Routes */}
              <Route path="/admin/dashboard" element={<AdminDashboard />} />
              <Route path="/admin/users" element={<UserManagement />} />
              <Route path="/admin/doctors" element={<DoctorManagement />} />
              <Route path="/admin/appointments" element={<AdminAppointments />} />
              <Route path="/admin/reports" element={<Reports />} />
              <Route path="/admin/settings" element={<AdminProfile />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
  )
}

export default App