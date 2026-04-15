import { useState } from 'react'
import { FaUser, FaUserMd, FaSearch, FaEdit, FaTrash, FaCheck, FaTimes } from 'react-icons/fa'
import { users, patients, doctors } from '../../utils/dummyData'

const UserManagement = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [roleFilter, setRoleFilter] = useState('all')
  const [userList, setUserList] = useState(users)

  const getAllUsers = () => {
    return userList.map(user => {
      let additionalData = {}
      if (user.role === 'patient') {
        const patientData = patients.find(p => p.user_id === user.id)
        additionalData = patientData || {}
      } else if (user.role === 'doctor') {
        const doctorData = doctors.find(d => d.user_id === user.id)
        additionalData = doctorData || {}
      }
      return { ...user, ...additionalData }
    })
  }

  const filteredUsers = getAllUsers().filter(user => {
    const matchesSearch = user.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         user.email.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesRole = roleFilter === 'all' || user.role === roleFilter
    
    return matchesSearch && matchesRole
  })

  const handleDeleteUser = (userId) => {
    if (confirm('Are you sure you want to delete this user?')) {
      setUserList(prev => prev.filter(user => user.id !== userId))
    }
  }

  const handleToggleStatus = (userId) => {
    setUserList(prev => prev.map(user => 
      user.id === userId 
        ? { ...user, is_active: !user.is_active }
        : user
    ))
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800">User Management</h1>
          <button className="btn-primary">Add New User</button>
        </div>

        {/* Filters */}
        <div className="card mb-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="relative">
              <FaSearch className="absolute left-3 top-3 text-gray-400" />
              <input
                type="text"
                placeholder="Search users..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="input-field pl-10"
              />
            </div>
            
            <select
              value={roleFilter}
              onChange={(e) => setRoleFilter(e.target.value)}
              className="input-field"
            >
              <option value="all">All Roles</option>
              <option value="patient">Patients</option>
              <option value="doctor">Doctors</option>
              <option value="admin">Admins</option>
            </select>
            
            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-600">Total Users: {filteredUsers.length}</span>
            </div>
          </div>
        </div>

        {/* Users Table */}
        <div className="card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    User
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Role
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Contact
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredUsers.map(user => (
                  <tr key={user.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center mr-4">
                          {user.role === 'doctor' ? (
                            <FaUserMd className="text-primary-500" />
                          ) : (
                            <FaUser className="text-primary-500" />
                          )}
                        </div>
                        <div>
                          <div className="text-sm font-medium text-gray-900">
                            {user.name || 'N/A'}
                          </div>
                          <div className="text-sm text-gray-500">{user.email}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${
                        user.role === 'admin' ? 'bg-red-100 text-red-800' :
                        user.role === 'doctor' ? 'bg-blue-100 text-blue-800' :
                        'bg-green-100 text-green-800'
                      }`}>
                        {user.role}
                      </span>
                      {user.role === 'doctor' && (
                        <div className="text-xs text-gray-500 mt-1">{user.specialty}</div>
                      )}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      <div>{user.phone || 'N/A'}</div>
                      {user.role === 'doctor' && (
                        <div className="text-xs text-gray-500">{user.location}</div>
                      )}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${
                        user.is_active !== false ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                      }`}>
                        {user.is_active !== false ? 'Active' : 'Inactive'}
                      </span>
                      {user.role === 'doctor' && (
                        <div className="text-xs text-gray-500 mt-1">
                          {user.is_verified ? 'Verified' : 'Pending Verification'}
                        </div>
                      )}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <div className="flex space-x-2">
                        <button className="text-blue-600 hover:text-blue-900">
                          <FaEdit />
                        </button>
                        <button
                          onClick={() => handleToggleStatus(user.id)}
                          className={user.is_active !== false ? 'text-red-600 hover:text-red-900' : 'text-green-600 hover:text-green-900'}
                        >
                          {user.is_active !== false ? <FaTimes /> : <FaCheck />}
                        </button>
                        <button
                          onClick={() => handleDeleteUser(user.id)}
                          className="text-red-600 hover:text-red-900"
                        >
                          <FaTrash />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-8">
          <div className="card text-center">
            <h3 className="text-2xl font-bold text-gray-800">{users.filter(u => u.role === 'patient').length}</h3>
            <p className="text-gray-600">Total Patients</p>
          </div>
          <div className="card text-center">
            <h3 className="text-2xl font-bold text-gray-800">{users.filter(u => u.role === 'doctor').length}</h3>
            <p className="text-gray-600">Total Doctors</p>
          </div>
          <div className="card text-center">
            <h3 className="text-2xl font-bold text-gray-800">{doctors.filter(d => d.is_verified).length}</h3>
            <p className="text-gray-600">Verified Doctors</p>
          </div>
          <div className="card text-center">
            <h3 className="text-2xl font-bold text-gray-800">{users.filter(u => u.role === 'admin').length}</h3>
            <p className="text-gray-600">Administrators</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default UserManagement