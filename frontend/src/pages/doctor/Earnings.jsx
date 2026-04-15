import { FaDollarSign, FaCalendarCheck, FaArrowUp, FaDownload } from 'react-icons/fa'
import { appointments, earnings } from '../../utils/dummyData'

const Earnings = () => {
  const doctorAppointments = appointments.filter(apt => apt.doctor_id === 1)
  const completedAppointments = doctorAppointments.filter(apt => apt.status === 'completed')
  const totalEarnings = completedAppointments.reduce((sum, apt) => sum + apt.fees, 0)
  const avgFee = completedAppointments.length > 0 ? totalEarnings / completedAppointments.length : 0

  const monthlyData = [
    { month: 'Jan 2024', earnings: 45000, appointments: 90, avgFee: 500 },
    { month: 'Dec 2023', earnings: 52000, appointments: 104, avgFee: 500 },
    { month: 'Nov 2023', earnings: 48000, appointments: 96, avgFee: 500 },
    { month: 'Oct 2023', earnings: 41000, appointments: 82, avgFee: 500 },
    { month: 'Sep 2023', earnings: 39000, appointments: 78, avgFee: 500 },
    { month: 'Aug 2023', earnings: 44000, appointments: 88, avgFee: 500 }
  ]

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800">Earnings Report</h1>
          <button className="btn-primary flex items-center">
            <FaDownload className="mr-2" />
            Download Report
          </button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="card text-center">
            <FaDollarSign className="text-3xl text-green-500 mx-auto mb-2" />
            <h3 className="text-2xl font-bold text-gray-800">₹{totalEarnings.toLocaleString()}</h3>
            <p className="text-gray-600">Total Earnings</p>
          </div>
          
          <div className="card text-center">
            <FaCalendarCheck className="text-3xl text-primary-500 mx-auto mb-2" />
            <h3 className="text-2xl font-bold text-gray-800">{completedAppointments.length}</h3>
            <p className="text-gray-600">Completed Appointments</p>
          </div>
          
          <div className="card text-center">
            <FaArrowUp className="text-3xl text-secondary-500 mx-auto mb-2" />
            <h3 className="text-2xl font-bold text-gray-800">₹{Math.round(avgFee)}</h3>
            <p className="text-gray-600">Average Fee</p>
          </div>
          
          <div className="card text-center">
            <FaDollarSign className="text-3xl text-accent-500 mx-auto mb-2" />
            <h3 className="text-2xl font-bold text-gray-800">₹{monthlyData[0].earnings.toLocaleString()}</h3>
            <p className="text-gray-600">This Month</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Monthly Earnings */}
          <div className="card">
            <h2 className="text-xl font-bold text-gray-800 mb-6">Monthly Earnings</h2>
            
            <div className="space-y-4">
              {monthlyData.map((month, index) => (
                <div key={index} className="flex justify-between items-center p-4 bg-gray-50 rounded-lg">
                  <div>
                    <h3 className="font-semibold text-gray-800">{month.month}</h3>
                    <p className="text-sm text-gray-600">{month.appointments} appointments</p>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-bold text-gray-800">₹{month.earnings.toLocaleString()}</p>
                    <p className="text-sm text-gray-600">Avg: ₹{month.avgFee}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Payments */}
          <div className="card">
            <h2 className="text-xl font-bold text-gray-800 mb-6">Recent Payments</h2>
            
            <div className="space-y-4">
              {completedAppointments.slice(-6).map(appointment => (
                <div key={appointment.id} className="flex justify-between items-center p-4 bg-gray-50 rounded-lg">
                  <div>
                    <h3 className="font-semibold text-gray-800">{appointment.patient_name}</h3>
                    <p className="text-sm text-gray-600">{appointment.appointment_date}</p>
                    <p className="text-sm text-gray-600">{appointment.reason}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-bold text-green-600">₹{appointment.fees}</p>
                    <span className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full">
                      Paid
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Earnings Summary */}
        <div className="card mt-8">
          <h2 className="text-xl font-bold text-gray-800 mb-6">Earnings Summary</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center p-6 bg-green-50 rounded-lg">
              <h3 className="text-lg font-semibold text-green-800 mb-2">Today's Earnings</h3>
              <p className="text-2xl font-bold text-green-600">₹1,500</p>
              <p className="text-sm text-green-600">3 appointments</p>
            </div>
            
            <div className="text-center p-6 bg-blue-50 rounded-lg">
              <h3 className="text-lg font-semibold text-blue-800 mb-2">This Week</h3>
              <p className="text-2xl font-bold text-blue-600">₹12,000</p>
              <p className="text-sm text-blue-600">24 appointments</p>
            </div>
            
            <div className="text-center p-6 bg-purple-50 rounded-lg">
              <h3 className="text-lg font-semibold text-purple-800 mb-2">Pending Payments</h3>
              <p className="text-2xl font-bold text-purple-600">₹3,200</p>
              <p className="text-sm text-purple-600">6 appointments</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Earnings