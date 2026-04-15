import { useState, useEffect } from 'react'
import { FaSearch, FaStar, FaMapMarkerAlt, FaCalendarPlus } from 'react-icons/fa'
import { getAllDoctors, searchDoctors } from '../../services/doctorService'
import { bookAppointment } from '../../services/appointmentService'

const FindDoctors = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [specialty, setSpecialty] = useState('')
  const [location, setLocation] = useState('')
  const [doctors, setDoctors] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchDoctors()
  }, [])

  const fetchDoctors = async () => {
    try {
      const response = await getAllDoctors()
      setDoctors(response.data)
    } catch (error) {
      console.error('Error fetching doctors:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleSearch = async () => {
    try {
      setLoading(true)
      const params = {}
      if (searchTerm) params.name = searchTerm
      if (specialty) params.specialty = specialty
      if (location) params.location = location
      
      const response = await searchDoctors(params)
      setDoctors(response.data)
    } catch (error) {
      console.error('Error searching doctors:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleBookAppointment = async (doctor) => {
    const user = JSON.parse(localStorage.getItem('user'))
    if (!user) {
      alert('Please login to book appointment')
      return
    }
    
    try {
      const appointmentData = {
        patientId: user.id,
        doctorId: doctor.id,
        appointmentDate: new Date().toISOString().split('T')[0],
        appointmentTime: '10:00',
        reason: 'General consultation',
        type: 'consultation'
      }
      
      await bookAppointment(appointmentData)
      alert(`Appointment booked with ${doctor.name}`)
    } catch (error) {
      alert('Failed to book appointment')
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-800 mb-8">Find Doctors</h1>
        
        {/* Search Filters */}
        <div className="card mb-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="relative">
              <FaSearch className="absolute left-3 top-3 text-gray-400" />
              <input
                type="text"
                placeholder="Search doctors or specialties"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="input-field pl-10"
              />
            </div>
            
            <select
              value={specialty}
              onChange={(e) => setSpecialty(e.target.value)}
              className="input-field"
            >
              <option value="">All Specialties</option>
              <option value="Cardiology">Cardiology</option>
              <option value="Neurology">Neurology</option>
              <option value="Dermatology">Dermatology</option>
            </select>
            
            <select
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="input-field"
            >
              <option value="">All Locations</option>
              <option value="Mumbai">Mumbai</option>
              <option value="Delhi">Delhi</option>
              <option value="Pune">Pune</option>
            </select>
            
            <button className="btn-primary">
              <FaSearch className="mr-2" />
              Search
            </button>
          </div>
        </div>

        {/* Doctors Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {loading ? (
            <div className="col-span-full text-center py-8">
              <p>Loading doctors...</p>
            </div>
          ) : (
            doctors.map(doctor => (
            <div key={doctor.id} className="card hover:shadow-lg transition-shadow">
              <div className="text-center mb-4">
                <img
                  src={doctor.image_url}
                  alt={doctor.name}
                  className="w-20 h-20 rounded-full mx-auto mb-3 object-cover"
                />
                <h3 className="text-xl font-bold text-gray-800">{doctor.name}</h3>
                <p className="text-primary-500 font-medium">{doctor.specialty}</p>
              </div>
              
              <div className="space-y-2 mb-4">
                <div className="flex items-center text-gray-600">
                  <FaMapMarkerAlt className="mr-2 text-primary-500" />
                  <span>{doctor.location}</span>
                </div>
                <div className="flex items-center text-gray-600">
                  <FaStar className="mr-2 text-yellow-500" />
                  <span>{doctor.rating} ({doctor.experience})</span>
                </div>
                <p className="text-gray-600">Fees: ₹{doctor.fees}</p>
                <p className="text-sm text-gray-500">{doctor.education}</p>
              </div>
              
              <button
                onClick={() => handleBookAppointment(doctor)}
                className="w-full btn-primary flex items-center justify-center"
              >
                <FaCalendarPlus className="mr-2" />
                Book Appointment
              </button>
            </div>
            ))
          )}
        </div>
      </div>
    </div>
  )
}

export default FindDoctors