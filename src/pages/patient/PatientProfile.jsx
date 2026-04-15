import { useState } from 'react'
import { FaUser, FaEdit, FaSave } from 'react-icons/fa'
import { useAuth } from '../../context/AuthContext'

const PatientProfile = () => {
  const { user } = useAuth()
  const [isEditing, setIsEditing] = useState(false)
  const [profile, setProfile] = useState({
    name: user?.name || 'John Doe',
    email: user?.email || 'john.doe@email.com',
    phone: user?.phone || '+91 98765 43220',
    age: user?.age || 35,
    gender: user?.gender || 'Male',
    blood_group: user?.blood_group || 'O+',
    address: user?.address || '123 Main St, Mumbai',
    emergency_contact: user?.emergency_contact || '+91 98765 43221',
    medical_history: user?.medical_history || 'Hypertension, Diabetes',
    allergies: user?.allergies || 'Penicillin'
  })

  const handleSave = () => {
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
          <h1 className="text-3xl font-bold text-gray-800">My Profile</h1>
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
              <FaUser className="text-4xl text-primary-500" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-800">{profile.name}</h2>
              <p className="text-gray-600">{profile.email}</p>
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
              <label className="block text-sm font-medium text-gray-700 mb-2">Age</label>
              {isEditing ? (
                <input
                  type="number"
                  value={profile.age}
                  onChange={(e) => handleChange('age', e.target.value)}
                  className="input-field"
                />
              ) : (
                <p className="text-gray-800 py-2">{profile.age}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Gender</label>
              {isEditing ? (
                <select
                  value={profile.gender}
                  onChange={(e) => handleChange('gender', e.target.value)}
                  className="input-field"
                >
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              ) : (
                <p className="text-gray-800 py-2">{profile.gender}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Blood Group</label>
              {isEditing ? (
                <select
                  value={profile.blood_group}
                  onChange={(e) => handleChange('blood_group', e.target.value)}
                  className="input-field"
                >
                  <option value="A+">A+</option>
                  <option value="A-">A-</option>
                  <option value="B+">B+</option>
                  <option value="B-">B-</option>
                  <option value="O+">O+</option>
                  <option value="O-">O-</option>
                  <option value="AB+">AB+</option>
                  <option value="AB-">AB-</option>
                </select>
              ) : (
                <p className="text-gray-800 py-2">{profile.blood_group}</p>
              )}
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-2">Address</label>
              {isEditing ? (
                <textarea
                  value={profile.address}
                  onChange={(e) => handleChange('address', e.target.value)}
                  className="input-field"
                  rows="2"
                />
              ) : (
                <p className="text-gray-800 py-2">{profile.address}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Emergency Contact</label>
              {isEditing ? (
                <input
                  type="tel"
                  value={profile.emergency_contact}
                  onChange={(e) => handleChange('emergency_contact', e.target.value)}
                  className="input-field"
                />
              ) : (
                <p className="text-gray-800 py-2">{profile.emergency_contact}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Medical History</label>
              {isEditing ? (
                <textarea
                  value={profile.medical_history}
                  onChange={(e) => handleChange('medical_history', e.target.value)}
                  className="input-field"
                  rows="2"
                />
              ) : (
                <p className="text-gray-800 py-2">{profile.medical_history}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Allergies</label>
              {isEditing ? (
                <input
                  type="text"
                  value={profile.allergies}
                  onChange={(e) => handleChange('allergies', e.target.value)}
                  className="input-field"
                />
              ) : (
                <p className="text-gray-800 py-2">{profile.allergies}</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default PatientProfile