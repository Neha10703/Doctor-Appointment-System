import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { FaHospital, FaBars, FaTimes, FaUser, FaSignOutAlt } from 'react-icons/fa'
import { useAuth } from '../context/AuthContext'

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)
  const navigate = useNavigate()
  const { user, userRole, logout, isAuthenticated } = useAuth()

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  const getNavLinks = () => {
    if (!isAuthenticated) {
      return [
        { name: 'Home', path: '/' },
        { name: 'About', path: '/about' },
        { name: 'Contact', path: '/contact' },
      ]
    }

    switch (userRole) {
      case 'patient':
        return [
          { name: 'Dashboard', path: '/patient/dashboard' },
          { name: 'Find Doctors', path: '/patient/doctors' },
          { name: 'Appointments', path: '/patient/appointments' },
          { name: 'Medical Records', path: '/patient/records' },
          { name: 'Profile', path: '/patient/profile' },
        ]
      case 'doctor':
        return [
          { name: 'Dashboard', path: '/doctor/dashboard' },
          { name: 'Appointments', path: '/doctor/appointments' },
          { name: 'Schedule', path: '/doctor/schedule' },
          { name: 'Patients', path: '/doctor/patients' },
          { name: 'Earnings', path: '/doctor/earnings' },
          { name: 'Profile', path: '/doctor/profile' },
        ]
      case 'admin':
        return [
          { name: 'Dashboard', path: '/admin/dashboard' },
          { name: 'Users', path: '/admin/users' },
          { name: 'Doctors', path: '/admin/doctors' },
          { name: 'Appointments', path: '/admin/appointments' },
          { name: 'Reports', path: '/admin/reports' },
          { name: 'Profile', path: '/admin/settings' },
        ]
      default:
        return []
    }
  }

  return (
    <nav className="bg-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center space-x-2">
            <FaHospital className="text-primary-500 text-2xl" />
            <span className="text-xl font-bold text-gray-800">MediCare</span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {getNavLinks().map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className="text-gray-600 hover:text-primary-500 font-medium transition-colors"
              >
                {link.name}
              </Link>
            ))}
            
            {isAuthenticated ? (
              <div className="flex items-center space-x-4">
                <span className="text-sm text-gray-600">
                  Welcome, {user?.name || 'User'}
                </span>
                <button
                  onClick={handleLogout}
                  className="flex items-center space-x-1 text-gray-600 hover:text-red-500"
                >
                  <FaSignOutAlt />
                  <span>Logout</span>
                </button>
              </div>
            ) : (
              <div className="flex space-x-4">
                <Link to="/login" className="btn-secondary">
                  Login
                </Link>
                <Link to="/register" className="btn-primary">
                  Register
                </Link>
              </div>
            )}
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-gray-600"
          >
            {isOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden py-4 border-t">
            {getNavLinks().map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className="block py-2 text-gray-600 hover:text-primary-500"
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </Link>
            ))}
            
            {isAuthenticated ? (
              <button
                onClick={handleLogout}
                className="block w-full text-left py-2 text-red-500"
              >
                Logout
              </button>
            ) : (
              <div className="flex flex-col space-y-2 mt-4">
                <Link to="/login" className="btn-secondary text-center">
                  Login
                </Link>
                <Link to="/register" className="btn-primary text-center">
                  Register
                </Link>
              </div>
            )}
          </div>
        )}
      </div>
    </nav>
  )
}

export default Navbar