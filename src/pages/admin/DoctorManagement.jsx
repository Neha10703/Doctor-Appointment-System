import { useState } from 'react'
import { FaUserMd, FaSearch, FaCheck, FaTimes, FaEye, FaStar } from 'react-icons/fa'
import { doctors, users } from '../../utils/dummyData'

const DoctorManagement = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [doctorList, setDoctorList] = useState(doctors)

  const filteredDoctors = doctorList.filter(doctor => {
    const matchesSearch = doctor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         doctor.specialty.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === 'all' || 
                         (statusFilter === 'verified' && doctor.is_verified) ||
                         (statusFilter === 'pending' && !doctor.is_verified)
    
    return matchesSearch && matchesStatus
  })

  const handleVerifyDoctor = (doctorId) => {
    setDoctorList(prev => prev.map(doctor => 
      doctor.id === doctorId ? { ...doctor, is_verified: true } : doctor
    ))
  }

  const handleRejectDoctor = (doctorId) => {
    if (confirm('Are you sure you want to reject this doctor?')) {
      setDoctorList(prev => prev.filter(doctor => doctor.id !== doctorId))
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800">Doctor Management</h1>
          <button className="btn-primary">Add New Doctor</button>
        </div>

        {/* Filters */}
        <div className="card mb-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="relative">
              <FaSearch className="absolute left-3 top-3 text-gray-400" />
              <input
                type="text"
                placeholder="Search doctors..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="input-field pl-10"
              />
            </div>
            
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="input-field"
            >
              <option value="all">All Status</option>
              <option value="verified">Verified</option>
              <option value="pending">Pending Verification</option>
            </select>
            
            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-600">Total Doctors: {filteredDoctors.length}</span>
            </div>
          </div>
        </div>

        {/* Doctors Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredDoctors.map(doctor => (
            <div key={doctor.id} className="card">
              <div className="text-center mb-4">
                <img
                  src={doctor.image_url}
                  alt={doctor.name}
                  className="w-20 h-20 rounded-full mx-auto mb-3 object-cover"
                />
                <h3 className="text-xl font-bold text-gray-800">{doctor.name}</h3>
                <p className="text-primary-500 font-medium">{doctor.specialty}</p>
                <div className="flex items-center justify-center mt-2">
                  <FaStar className="text-yellow-500 mr-1" />
                  <span className="text-gray-600">{doctor.rating}</span>
                </div>
              </div>
              
              <div className="space-y-2 mb-4">
                <p className="text-gray-600"><strong>Experience:</strong> {doctor.experience}</p>
                <p className="text-gray-600"><strong>Location:</strong> {doctor.location}</p>
                <p className="text-gray-600"><strong>Fees:</strong> ₹{doctor.fees}</p>
                <p className="text-gray-600"><strong>Education:</strong> {doctor.education}</p>
                <p className="text-gray-600"><strong>Phone:</strong> {doctor.phone}</p>
              </div>

              <div className="mb-4">
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                  doctor.is_verified ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                }`}>
                  {doctor.is_verified ? 'Verified' : 'Pending Verification'}
                </span>
              </div>

              <div className="space-y-2">
                <button className="w-full btn-secondary flex items-center justify-center">
                  <FaEye className="mr-2" />
                  View Details
                </button>
                
                {!doctor.is_verified && (
                  <div className="flex space-x-2">
                    <button
                      onClick={() => handleVerifyDoctor(doctor.id)}
                      className="flex-1 bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg font-medium transition-colors flex items-center justify-center"
                    >
                      <FaCheck className="mr-2" />
                      Verify
                    </button>
                    <button
                      onClick={() => handleRejectDoctor(doctor.id)}
                      className="flex-1 bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg font-medium transition-colors flex items-center justify-center"
                    >
                      <FaTimes className="mr-2" />
                      Reject
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-8">
          <div className="card text-center">
            <h3 className="text-2xl font-bold text-gray-800">{doctors.length}</h3>
            <p className="text-gray-600">Total Doctors</p>
          </div>
          <div className="card text-center">
            <h3 className="text-2xl font-bold text-gray-800">{doctors.filter(d => d.is_verified).length}</h3>
            <p className="text-gray-600">Verified</p>
          </div>
          <div className="card text-center">
            <h3 className="text-2xl font-bold text-gray-800">{doctors.filter(d => !d.is_verified).length}</h3>
            <p className="text-gray-600">Pending</p>
          </div>
          <div className="card text-center">
            <h3 className="text-2xl font-bold text-gray-800">{(doctors.reduce((sum, d) => sum + d.rating, 0) / doctors.length).toFixed(1)}</h3>
            <p className="text-gray-600">Avg Rating</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default DoctorManagement