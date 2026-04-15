import { Link } from 'react-router-dom'
import { FaUserMd, FaCalendarCheck, FaShieldAlt, FaClock, FaUsers, FaStar } from 'react-icons/fa'

const Landing = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary-500 to-primary-700 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-6">
            Your Health, Our Priority
          </h1>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Connect with qualified doctors, book appointments instantly, and manage your healthcare journey with ease.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/register" className="bg-white text-primary-500 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
              Get Started
            </Link>
            <Link to="/login" className="border-2 border-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-primary-500 transition-colors">
              Login
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Why Choose MediCare?</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              We provide comprehensive healthcare solutions with cutting-edge technology and experienced professionals.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="card text-center">
              <FaUserMd className="text-4xl text-primary-500 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Expert Doctors</h3>
              <p className="text-gray-600">Connect with certified and experienced healthcare professionals.</p>
            </div>
            
            <div className="card text-center">
              <FaCalendarCheck className="text-4xl text-secondary-500 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Easy Booking</h3>
              <p className="text-gray-600">Book appointments instantly with our user-friendly platform.</p>
            </div>
            
            <div className="card text-center">
              <FaShieldAlt className="text-4xl text-accent-500 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Secure & Private</h3>
              <p className="text-gray-600">Your medical data is protected with enterprise-grade security.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            <div>
              <FaUsers className="text-4xl text-primary-500 mx-auto mb-2" />
              <div className="text-3xl font-bold text-gray-800">10,000+</div>
              <div className="text-gray-600">Happy Patients</div>
            </div>
            <div>
              <FaUserMd className="text-4xl text-secondary-500 mx-auto mb-2" />
              <div className="text-3xl font-bold text-gray-800">500+</div>
              <div className="text-gray-600">Expert Doctors</div>
            </div>
            <div>
              <FaCalendarCheck className="text-4xl text-accent-500 mx-auto mb-2" />
              <div className="text-3xl font-bold text-gray-800">50,000+</div>
              <div className="text-gray-600">Appointments</div>
            </div>
            <div>
              <FaStar className="text-4xl text-yellow-500 mx-auto mb-2" />
              <div className="text-3xl font-bold text-gray-800">4.9</div>
              <div className="text-gray-600">Rating</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary-500 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Get Started?</h2>
          <p className="text-xl mb-8">Join thousands of patients who trust MediCare for their healthcare needs.</p>
          <Link to="/register" className="bg-white text-primary-500 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
            Register Now
          </Link>
        </div>
      </section>
    </div>
  )
}

export default Landing