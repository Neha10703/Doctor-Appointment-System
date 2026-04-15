import { FaUsers, FaUserMd, FaCalendarCheck, FaDollarSign, FaArrowUp } from 'react-icons/fa'
import { systemStats, appointments, doctors, patients } from '../../utils/dummyData'

const AdminDashboard = () => {
  const recentAppointments = appointments.slice(-5)

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-800 mb-8">Admin Dashboard</h1>
        
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-6 mb-8">
          <div className="card text-center">
            <FaUsers className="text-3xl text-primary-500 mx-auto mb-2" />
            <h3 className="text-2xl font-bold text-gray-800">{systemStats.totalUsers.toLocaleString()}</h3>
            <p className="text-gray-600">Total Users</p>
          </div>
          
          <div className="card text-center">
            <FaUserMd className="text-3xl text-secondary-500 mx-auto mb-2" />
            <h3 className="text-2xl font-bold text-gray-800">{systemStats.totalDoctors.toLocaleString()}</h3>
            <p className="text-gray-600">Doctors</p>
          </div>
          
          <div className="card text-center">
            <FaCalendarCheck className="text-3xl text-accent-500 mx-auto mb-2" />
            <h3 className="text-2xl font-bold text-gray-800">{systemStats.totalAppointments.toLocaleString()}</h3>
            <p className="text-gray-600">Appointments</p>
          </div>
          
          <div className="card text-center">
            <FaDollarSign className="text-3xl text-green-500 mx-auto mb-2" />
            <h3 className="text-2xl font-bold text-gray-800">₹{(systemStats.totalRevenue / 100000).toFixed(1)}L</h3>
            <p className="text-gray-600">Revenue</p>
          </div>
          
          <div className="card text-center">
            <FaArrowUp className="text-3xl text-blue-500 mx-auto mb-2" />
            <h3 className="text-2xl font-bold text-gray-800">{systemStats.monthlyGrowth}%</h3>
            <p className="text-gray-600">Growth</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Recent Appointments */}
          <div className="card">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Recent Appointments</h2>
            <div className="space-y-4">
              {recentAppointments.map(apt => (
                <div key={apt.id} className="flex justify-between items-center p-4 bg-gray-50 rounded-lg">
                  <div>
                    <h3 className="font-semibold text-gray-800">{apt.patient_name}</h3>
                    <p className="text-sm text-gray-600">{apt.doctor_name}</p>
                    <p className="text-sm text-primary-500">{apt.appointment_date} at {apt.appointment_time}</p>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                    apt.status === 'confirmed' ? 'bg-green-100 text-green-800' :
                    apt.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-blue-100 text-blue-800'
                  }`}>
                    {apt.status}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* System Overview */}
          <div className="card">
            <h2 className="text-xl font-bold text-gray-800 mb-4">System Overview</h2>
            <div className="space-y-4">
              <div className="flex justify-between items-center p-4 bg-gray-50 rounded-lg">
                <span className="text-gray-600">Active Doctors</span>
                <span className="font-semibold text-gray-800">{doctors.length}</span>
              </div>
              <div className="flex justify-between items-center p-4 bg-gray-50 rounded-lg">
                <span className="text-gray-600">Registered Patients</span>
                <span className="font-semibold text-gray-800">{patients.length}</span>
              </div>
              <div className="flex justify-between items-center p-4 bg-gray-50 rounded-lg">
                <span className="text-gray-600">Pending Verifications</span>
                <span className="font-semibold text-red-600">3</span>
              </div>
              <div className="flex justify-between items-center p-4 bg-gray-50 rounded-lg">
                <span className="text-gray-600">Support Tickets</span>
                <span className="font-semibold text-yellow-600">12</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AdminDashboard