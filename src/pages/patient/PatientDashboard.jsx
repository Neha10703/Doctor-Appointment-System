import { FaCalendarCheck, FaUserMd, FaClock, FaFileAlt } from 'react-icons/fa'
import { appointments } from '../../utils/dummyData'

const PatientDashboard = () => {
  const userAppointments = appointments.filter(apt => apt.patient_id === 1)
  const upcomingAppointments = userAppointments.filter(apt => new Date(apt.date) >= new Date())
  
  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-800 mb-8">Patient Dashboard</h1>
        
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="card text-center">
            <FaCalendarCheck className="text-3xl text-primary-500 mx-auto mb-2" />
            <h3 className="text-2xl font-bold text-gray-800">{upcomingAppointments.length}</h3>
            <p className="text-gray-600">Upcoming Appointments</p>
          </div>
          
          <div className="card text-center">
            <FaUserMd className="text-3xl text-secondary-500 mx-auto mb-2" />
            <h3 className="text-2xl font-bold text-gray-800">{userAppointments.length}</h3>
            <p className="text-gray-600">Total Appointments</p>
          </div>
          
          <div className="card text-center">
            <FaClock className="text-3xl text-accent-500 mx-auto mb-2" />
            <h3 className="text-2xl font-bold text-gray-800">{userAppointments.filter(a => a.status === 'completed').length}</h3>
            <p className="text-gray-600">Completed</p>
          </div>
          
          <div className="card text-center">
            <FaFileAlt className="text-3xl text-red-500 mx-auto mb-2" />
            <h3 className="text-2xl font-bold text-gray-800">5</h3>
            <p className="text-gray-600">Medical Records</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Upcoming Appointments */}
          <div className="card">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Upcoming Appointments</h2>
            <div className="space-y-4">
              {upcomingAppointments.map(apt => (
                <div key={apt.id} className="flex justify-between items-center p-4 bg-gray-50 rounded-lg">
                  <div>
                    <h3 className="font-semibold text-gray-800">{apt.doctor_name}</h3>
                    <p className="text-sm text-gray-600">{apt.specialty}</p>
                    <p className="text-sm text-primary-500">{apt.appointment_date} at {apt.appointment_time}</p>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                    apt.status === 'confirmed' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                  }`}>
                    {apt.status}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Activity */}
          <div className="card">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Recent Activity</h2>
            <div className="space-y-4">
              {userAppointments.slice(-3).map(apt => (
                <div key={apt.id} className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg">
                  <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center">
                    <FaCalendarCheck className="text-primary-500" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-800">Appointment with {apt.doctor_name}</p>
                    <p className="text-sm text-gray-600">{apt.appointment_date} - {apt.status}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default PatientDashboard