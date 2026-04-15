import { useState } from 'react'
import { FaUser, FaEdit, FaSave, FaCog, FaLock } from 'react-icons/fa'
import { useAuth } from '../../context/AuthContext'

const AdminProfile = () => {
  const { user } = useAuth()
  const [isEditing, setIsEditing] = useState(false)
  const [profile, setProfile] = useState({
    name: 'Admin User',
    email: user?.email || 'admin@medicare.com',
    phone: '+91 98765 43200',
    role: 'System Administrator',
    department: 'IT Administration',
    joinDate: '2023-01-15',
    lastLogin: '2024-01-15 10:30 AM',
    permissions: ['User Management', 'Doctor Verification', 'System Settings', 'Reports Access'],
    address: 'MediCare Headquarters, Mumbai',
    emergencyContact: '+91 98765 43201'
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
          <h1 className="text-3xl font-bold text-gray-800">Admin Profile</h1>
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
            <div className="w-24 h-24 bg-red-100 rounded-full flex items-center justify-center mr-6">
              <FaUser className="text-4xl text-red-500" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-800">{profile.name}</h2>
              <p className="text-red-500 font-medium">{profile.role}</p>
              <p className="text-gray-600">{profile.department}</p>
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
              <label className="block text-sm font-medium text-gray-700 mb-2">Role</label>
              <p className="text-gray-800 py-2">{profile.role}</p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Department</label>
              {isEditing ? (
                <input
                  type="text"
                  value={profile.department}
                  onChange={(e) => handleChange('department', e.target.value)}
                  className="input-field"
                />
              ) : (
                <p className="text-gray-800 py-2">{profile.department}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Join Date</label>
              <p className="text-gray-800 py-2">{profile.joinDate}</p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Last Login</label>
              <p className="text-gray-800 py-2">{profile.lastLogin}</p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Emergency Contact</label>
              {isEditing ? (
                <input
                  type="tel"
                  value={profile.emergencyContact}
                  onChange={(e) => handleChange('emergencyContact', e.target.value)}
                  className="input-field"
                />
              ) : (
                <p className="text-gray-800 py-2">{profile.emergencyContact}</p>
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

            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-2">Permissions</label>
              <div className="flex flex-wrap gap-2 py-2">
                {profile.permissions.map((permission, index) => (
                  <span key={index} className="px-3 py-1 bg-red-100 text-red-700 rounded-full text-sm">
                    {permission}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Security Settings */}
        <div className="card mt-8">
          <h2 className="text-xl font-bold text-gray-800 mb-6 flex items-center">
            <FaLock className="mr-3 text-red-500" />
            Security Settings
          </h2>
          
          <div className="space-y-4">
            <button className="w-full md:w-auto btn-secondary flex items-center justify-center">
              <FaLock className="mr-2" />
              Change Password
            </button>
            
            <button className="w-full md:w-auto btn-secondary flex items-center justify-center">
              <FaCog className="mr-2" />
              Two-Factor Authentication
            </button>
            
            <button className="w-full md:w-auto btn-secondary flex items-center justify-center">
              <FaUser className="mr-2" />
              Login History
            </button>
          </div>
        </div>

        {/* System Access */}
        <div className="card mt-8">
          <h2 className="text-xl font-bold text-gray-800 mb-6">System Access Summary</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-semibold text-gray-700 mb-2">Access Level</h3>
              <p className="text-gray-600">Full System Administrator</p>
            </div>
            
            <div>
              <h3 className="font-semibold text-gray-700 mb-2">Account Status</h3>
              <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium">
                Active
              </span>
            </div>
            
            <div>
              <h3 className="font-semibold text-gray-700 mb-2">Session Timeout</h3>
              <p className="text-gray-600">30 minutes</p>
            </div>
            
            <div>
              <h3 className="font-semibold text-gray-700 mb-2">Multi-Factor Auth</h3>
              <span className="px-3 py-1 bg-yellow-100 text-yellow-800 rounded-full text-sm font-medium">
                Enabled
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AdminProfile