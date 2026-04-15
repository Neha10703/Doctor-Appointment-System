import { useState } from 'react'
import { FaCalendarAlt, FaClock, FaUser, FaCheck, FaTimes } from 'react-icons/fa'
import { appointments } from '../../utils/dummyData'

const DoctorAppointments = () => {
  const [appointmentList, setAppointmentList] = useState(appointments.filter(apt => apt.doctor_id === 1))
  const [filter, setFilter] = useState('all')

  const filteredAppointments = appointmentList.filter(apt => {
    if (filter === 'all') return true
    return apt.status === filter
  })

  const handleStatusChange = (id, newStatus) => {
    setAppointmentList(prev => 
      prev.map(apt => apt.id === id ? { ...apt, status: newStatus } : apt)
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800">My Appointments</h1>
          
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="input-field w-auto"
          >
            <option value="all">All Appointments</option>
            <option value="pending">Pending</option>
            <option value="confirmed">Confirmed</option>
            <option value="completed">Completed</option>
          </select>
        </div>

        <div className="space-y-4">
          {filteredAppointments.map(appointment => (
            <div key={appointment.id} className="card">
              <div className="flex flex-col md:flex-row md:items-center justify-between">
                <div className="flex-1">
                  <div className="flex items-center mb-2">
                    <FaUser className="text-primary-500 mr-2" />
                    <h3 className="text-xl font-bold text-gray-800">{appointment.patient_name}</h3>
                    <span className={`ml-4 px-3 py-1 rounded-full text-sm font-medium ${
                      appointment.status === 'confirmed' ? 'bg-green-100 text-green-800' :
                      appointment.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-blue-100 text-blue-800'
                    }`}>
                      {appointment.status}
                    </span>
                  </div>
                  
                  <div className="flex items-center space-x-4 text-gray-600 mb-2">
                    <div className="flex items-center">
                      <FaCalendarAlt className="mr-2" />
                      <span>{appointment.appointment_date}</span>
                    </div>
                    <div className="flex items-center">
                      <FaClock className="mr-2" />
                      <span>{appointment.appointment_time}</span>
                    </div>
                  </div>
                  
                  <p className="text-gray-600 mb-2">Reason: {appointment.reason}</p>
                  <p className="text-gray-600 mb-2">Type: {appointment.type}</p>
                  <p className="text-gray-800 font-medium">Fees: ₹{appointment.fees}</p>
                </div>
                
                {appointment.status === 'pending' && (
                  <div className="flex space-x-2 mt-4 md:mt-0">
                    <button
                      onClick={() => handleStatusChange(appointment.id, 'confirmed')}
                      className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg font-medium transition-colors flex items-center"
                    >
                      <FaCheck className="mr-2" />
                      Confirm
                    </button>
                    <button
                      onClick={() => handleStatusChange(appointment.id, 'cancelled')}
                      className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg font-medium transition-colors flex items-center"
                    >
                      <FaTimes className="mr-2" />
                      Cancel
                    </button>
                  </div>
                )}
                
                {appointment.status === 'confirmed' && (
                  <button
                    onClick={() => handleStatusChange(appointment.id, 'completed')}
                    className="btn-primary mt-4 md:mt-0"
                  >
                    Mark Complete
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>

        {filteredAppointments.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No appointments found.</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default DoctorAppointments