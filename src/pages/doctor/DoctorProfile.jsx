import { useState, useEffect } from 'react'
import { FaUserMd, FaEdit, FaSave, FaStar } from 'react-icons/fa'

const DoctorProfile = () => {
  const [isEditing, setIsEditing] = useState(false)
  const [profile, setProfile] = useState({
    name: 'Dr. Sarah Johnson',
    email: 'dr.sarah@hospital.com',
    phone: '+91 98765 43210',
    specialty: 'Cardiology',
    experience: '15 years',
    education: 'MBBS, MD Cardiology',
    fees: 500,
    location: 'Mumbai',
    rating: 4.8,
    availability: ['09:00', '10:00', '11:00', '14:00', '15:00']
  })

  useEffect(() => {
    const userData = localStorage.getItem('user')
    if (userData) {
      const user = JSON.parse(userData)
      setProfile({
        name: user.name || 'Dr. Sarah Johnson',
        email: user.email || 'dr.sarah@hospital.com',
        phone: user.phone || '+91 98765 43210',
        specialty: user.specialty || 'Cardiology',
        experience: user.experience || '15 years',
        education: user.education || 'MBBS, MD Cardiology',
        fees: user.fees || 500,
        location: user.location || 'Mumbai',
        rating: user.rating || 4.8,
        availability: user.availability || ['09:00', '10:00', '11:00', '14:00', '15:00']
      })
    }
  }, [])

  const handleSave = () => {
    const userData = localStorage.getItem('user')
    if (userData) {
      const user = JSON.parse(userData)
      const updatedUser = { ...user, ...profile }
      localStorage.setItem('user', JSON.stringify(updatedUser))
    }
    setIsEditing(false)
    alert('Profile updated successfully!')
  }

  const handleChange = (field, value) => {
    setProfile(prev => ({ ...prev, [field]: value }))
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-4xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800">Doctor Profile</h1>
          <button
            onClick={isEditing ? handleSave : () => setIsEditing(true)}
            className="btn-primary flex items-center"
          >
            {isEditing ? <FaSave className="mr-2" /> : <FaEdit className="mr-2" />}
            {isEditing ? 'Save Changes' : 'Edit Profile'}
          </button>
        </div>

        <div className="card">
          <div className="flex items-center mb-8">
            <div className="w-24 h-24 bg-primary-100 rounded-full flex items-center justify-center mr-6">
              <FaUserMd className="text-4xl text-primary-500" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-800">{profile.name}</h2>
              <p className="text-primary-500 font-medium">{profile.specialty}</p>
              <div className="flex items-center mt-1">
                <FaStar className="text-yellow-500 mr-1" />
                <span className="text-gray-600">{profile.rating} Rating</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
              {isEditing ? (
                <input
                  type="text"
                  value={profile.name}
                  onChange={(e) => handleChange('name', e.target.value)}
                  className="input-field"
                />
              ) : (
                <p className="text-gray-800 py-2">{profile.name}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
              <p className="text-gray-800 py-2">{profile.email}</p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Phone</label>
              {isEditing ? (
                <input
                  type="tel"
                  value={profile.phone}
                  onChange={(e) => handleChange('phone', e.target.value)}
                  className="input-field"
                />
              ) : (
                <p className="text-gray-800 py-2">{profile.phone}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Specialty</label>
              {isEditing ? (
                <select
                  value={profile.specialty}
                  onChange={(e) => handleChange('specialty', e.target.value)}
                  className="input-field"
                >
                  <option value="Cardiology">Cardiology</option>
                  <option value="Neurology">Neurology</option>
                  <option value="Dermatology">Dermatology</option>
                  <option value="Orthopedics">Orthopedics</option>
                  <option value="Pediatrics">Pediatrics</option>
                </select>
              ) : (
                <p className="text-gray-800 py-2">{profile.specialty}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Experience</label>
              {isEditing ? (
                <input
                  type="text"
                  value={profile.experience}
                  onChange={(e) => handleChange('experience', e.target.value)}
                  className="input-field"
                />
              ) : (
                <p className="text-gray-800 py-2">{profile.experience}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Location</label>
              {isEditing ? (
                <input
                  type="text"
                  value={profile.location}
                  onChange={(e) => handleChange('location', e.target.value)}
                  className="input-field"
                />
              ) : (
                <p className="text-gray-800 py-2">{profile.location}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Consultation Fees (₹)</label>
              {isEditing ? (
                <input
                  type="number"
                  value={profile.fees}
                  onChange={(e) => handleChange('fees', e.target.value)}
                  className="input-field"
                />
              ) : (
                <p className="text-gray-800 py-2">₹{profile.fees}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Rating</label>
              <p className="text-gray-800 py-2 flex items-center">
                <FaStar className="text-yellow-500 mr-1" />
                {profile.rating}
              </p>
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-2">Education</label>
              {isEditing ? (
                <textarea
                  value={profile.education}
                  onChange={(e) => handleChange('education', e.target.value)}
                  className="input-field"
                  rows="2"
                />
              ) : (
                <p className="text-gray-800 py-2">{profile.education}</p>
              )}
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-2">Available Time Slots</label>
              <div className="flex flex-wrap gap-2 py-2">
                {profile.availability.map((time, index) => (
                  <span key={index} className="px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-sm">
                    {time}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default DoctorProfile