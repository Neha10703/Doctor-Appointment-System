import { FaCalendarCheck, FaUsers, FaDollarSign, FaClock } from 'react-icons/fa'
import { appointments, earnings } from '../../utils/dummyData'

const DoctorDashboard = () => {
  const doctorAppointments = appointments.filter(apt => apt.doctor_id === 1)
  const todayAppointments = doctorAppointments.filter(apt => apt.appointment_date === new Date().toISOString().split('T')[0])
  const totalEarnings = earnings[0].totalEarnings

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-800 mb-8">Doctor Dashboard</h1>
        
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="card text-center">
            <FaCalendarCheck className="text-3xl text-primary-500 mx-auto mb-2" />
            <h3 className="text-2xl font-bold text-gray-800">{todayAppointments.length}</h3>
            <p className="text-gray-600">Today's Appointments</p>
          </div>
          
          <div className="card text-center">
            <FaUsers className="text-3xl text-secondary-500 mx-auto mb-2" />
            <h3 className="text-2xl font-bold text-gray-800">{doctorAppointments.length}</h3>
            <p className="text-gray-600">Total Patients</p>
          </div>
          
          <div className="card text-center">
            <FaDollarSign className="text-3xl text-accent-500 mx-auto mb-2" />
            <h3 className="text-2xl font-bold text-gray-800">₹{totalEarnings.toLocaleString()}</h3>
            <p className="text-gray-600">Monthly Earnings</p>
          </div>
          
          <div className="card text-center">
            <FaClock className="text-3xl text-red-500 mx-auto mb-2" />
            <h3 className="text-2xl font-bold text-gray-800">{doctorAppointments.filter(a => a.status === 'pending').length}</h3>
            <p className="text-gray-600">Pending Appointments</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Today's Appointments */}
          <div className="card">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Today's Schedule</h2>
            <div className="space-y-4">
              {todayAppointments.length > 0 ? (
                todayAppointments.map(apt => (
                  <div key={apt.id} className="flex justify-between items-center p-4 bg-gray-50 rounded-lg">
                    <div>
                      <h3 className="font-semibold text-gray-800">{apt.patient_name}</h3>
                      <p className="text-sm text-gray-600">{apt.reason}</p>
                      <p className="text-sm text-primary-500">{apt.appointment_time}</p>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                      apt.status === 'confirmed' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                    }`}>
                      {apt.status}
                    </span>
                  </div>
                ))
              ) : (
                <p className="text-gray-500 text-center py-8">No appointments scheduled for today</p>
              )}
            </div>
          </div>

          {/* Recent Patients */}
          <div className="card">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Recent Patients</h2>
            <div className="space-y-4">
              {doctorAppointments.slice(-5).map(apt => (
                <div key={apt.id} className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg">
                  <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center">
                    <FaUsers className="text-primary-500" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-800">{apt.patient_name}</p>
                    <p className="text-sm text-gray-600">{apt.appointment_date} - {apt.reason}</p>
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

export default DoctorDashboard