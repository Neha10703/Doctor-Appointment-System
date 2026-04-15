import { FaHospital, FaPhone, FaEnvelope, FaMapMarkerAlt, FaFacebook, FaTwitter, FaInstagram, FaLinkedin } from 'react-icons/fa'
import { Link } from 'react-router-dom'

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <FaHospital className="text-primary-500 text-2xl" />
              <span className="text-xl font-bold">MediCare</span>
            </div>
            <p className="text-gray-400">
              Your trusted healthcare partner providing quality medical services and connecting patients with the best doctors.
            </p>
            <div className="flex space-x-4">
              <FaFacebook className="text-gray-400 hover:text-primary-500 cursor-pointer" />
              <FaTwitter className="text-gray-400 hover:text-primary-500 cursor-pointer" />
              <FaInstagram className="text-gray-400 hover:text-primary-500 cursor-pointer" />
              <FaLinkedin className="text-gray-400 hover:text-primary-500 cursor-pointer" />
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link to="/" className="text-gray-400 hover:text-white">Home</Link></li>
              <li><Link to="/about" className="text-gray-400 hover:text-white">About Us</Link></li>
              <li><Link to="/contact" className="text-gray-400 hover:text-white">Contact</Link></li>
              <li><Link to="/login" className="text-gray-400 hover:text-white">Login</Link></li>
              <li><Link to="/register" className="text-gray-400 hover:text-white">Register</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Services</h3>
            <ul className="space-y-2 text-gray-400">
              <li>Online Consultations</li>
              <li>Appointment Booking</li>
              <li>Medical Records</li>
              <li>Prescription Management</li>
              <li>Health Monitoring</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact Info</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <FaMapMarkerAlt className="text-primary-500" />
                <span className="text-gray-400">123 Medical Street, Mumbai, India</span>
              </div>
              <div className="flex items-center space-x-3">
                <FaPhone className="text-primary-500" />
                <span className="text-gray-400">+91 98765 43210</span>
              </div>
              <div className="flex items-center space-x-3">
                <FaEnvelope className="text-primary-500" />
                <span className="text-gray-400">info@medicare.com</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center">
          <p className="text-gray-400">
            © 2024 MediCare. All rights reserved. | Privacy Policy | Terms of Service
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer