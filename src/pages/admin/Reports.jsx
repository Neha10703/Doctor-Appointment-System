import { FaDownload, FaChartBar, FaDollarSign, FaUsers, FaCalendarCheck } from 'react-icons/fa'
import { appointments, doctors, patients, systemStats } from '../../utils/dummyData'

const Reports = () => {
  const monthlyData = [
    { month: 'Jan 2024', appointments: 45, revenue: 22500, newPatients: 12, newDoctors: 2 },
    { month: 'Dec 2023', appointments: 52, revenue: 26000, newPatients: 15, newDoctors: 1 },
    { month: 'Nov 2023', appointments: 48, revenue: 24000, newPatients: 10, newDoctors: 3 },
    { month: 'Oct 2023', appointments: 41, revenue: 20500, newPatients: 8, newDoctors: 1 },
    { month: 'Sep 2023', appointments: 39, revenue: 19500, newPatients: 14, newDoctors: 2 },
    { month: 'Aug 2023', appointments: 44, revenue: 22000, newPatients: 11, newDoctors: 0 }
  ]

  const specialtyStats = [
    { specialty: 'Cardiology', appointments: 25, revenue: 12500 },
    { specialty: 'Neurology', appointments: 18, revenue: 10800 },
    { specialty: 'Dermatology', apartments: 12, revenue: 4800 }
  ]

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800">Reports & Analytics</h1>
          <div className="flex space-x-4">
            <button className="btn-secondary flex items-center">
              <FaChartBar className="mr-2" />
              Generate Report
            </button>
            <button className="btn-primary flex items-center">
              <FaDownload className="mr-2" />
              Export Data
            </button>
          </div>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="card text-center">
            <FaCalendarCheck className="text-3xl text-primary-500 mx-auto mb-2" />
            <h3 className="text-2xl font-bold text-gray-800">{appointments.length}</h3>
            <p className="text-gray-600">Total Appointments</p>
            <p className="text-sm text-green-600 mt-1">+12% from last month</p>
          </div>
          
          <div className="card text-center">
            <FaDollarSign className="text-3xl text-green-500 mx-auto mb-2" />
            <h3 className="text-2xl font-bold text-gray-800">₹{systemStats.totalRevenue.toLocaleString()}</h3>
            <p className="text-gray-600">Total Revenue</p>
            <p className="text-sm text-green-600 mt-1">+8% from last month</p>
          </div>
          
          <div className="card text-center">
            <FaUsers className="text-3xl text-blue-500 mx-auto mb-2" />
            <h3 className="text-2xl font-bold text-gray-800">{patients.length}</h3>
            <p className="text-gray-600">Active Patients</p>
            <p className="text-sm text-green-600 mt-1">+15% from last month</p>
          </div>
          
          <div className="card text-center">
            <FaUsers className="text-3xl text-purple-500 mx-auto mb-2" />
            <h3 className="text-2xl font-bold text-gray-800">{doctors.length}</h3>
            <p className="text-gray-600">Active Doctors</p>
            <p className="text-sm text-green-600 mt-1">+5% from last month</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Monthly Trends */}
          <div className="card">
            <h2 className="text-xl font-bold text-gray-800 mb-6">Monthly Trends</h2>
            
            <div className="space-y-4">
              {monthlyData.map((month, index) => (
                <div key={index} className="p-4 bg-gray-50 rounded-lg">
                  <div className="flex justify-between items-center mb-2">
                    <h3 className="font-semibold text-gray-800">{month.month}</h3>
                    <span className="text-lg font-bold text-green-600">₹{month.revenue.toLocaleString()}</span>
                  </div>
                  
                  <div className="grid grid-cols-3 gap-4 text-sm text-gray-600">
                    <div>
                      <p className="font-medium">{month.appointments}</p>
                      <p>Appointments</p>
                    </div>
                    <div>
                      <p className="font-medium">{month.newPatients}</p>
                      <p>New Patients</p>
                    </div>
                    <div>
                      <p className="font-medium">{month.newDoctors}</p>
                      <p>New Doctors</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Specialty Performance */}
          <div className="card">
            <h2 className="text-xl font-bold text-gray-800 mb-6">Specialty Performance</h2>
            
            <div className="space-y-4">
              {specialtyStats.map((specialty, index) => (
                <div key={index} className="p-4 bg-gray-50 rounded-lg">
                  <div className="flex justify-between items-center mb-2">
                    <h3 className="font-semibold text-gray-800">{specialty.specialty}</h3>
                    <span className="text-lg font-bold text-primary-600">₹{specialty.revenue?.toLocaleString()}</span>
                  </div>
                  
                  <div className="flex justify-between text-sm text-gray-600">
                    <span>{specialty.appointments} appointments</span>
                    <span>Avg: ₹{Math.round((specialty.revenue || 0) / (specialty.appointments || 1))}</span>
                  </div>
                  
                  <div className="mt-2 bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-primary-500 h-2 rounded-full" 
                      style={{ width: `${(specialty.appointments / 60) * 100}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Detailed Reports */}
        <div className="card mt-8">
          <h2 className="text-xl font-bold text-gray-800 mb-6">System Analytics</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center p-6 bg-blue-50 rounded-lg">
              <h3 className="text-lg font-semibold text-blue-800 mb-2">Appointment Success Rate</h3>
              <p className="text-3xl font-bold text-blue-600">
                {Math.round((appointments.filter(a => a.status === 'completed').length / appointments.length) * 100)}%
              </p>
              <p className="text-sm text-blue-600">
                {appointments.filter(a => a.status === 'completed').length} of {appointments.length} completed
              </p>
            </div>
            
            <div className="text-center p-6 bg-green-50 rounded-lg">
              <h3 className="text-lg font-semibold text-green-800 mb-2">Doctor Verification Rate</h3>
              <p className="text-3xl font-bold text-green-600">
                {Math.round((doctors.filter(d => d.is_verified).length / doctors.length) * 100)}%
              </p>
              <p className="text-sm text-green-600">
                {doctors.filter(d => d.is_verified).length} of {doctors.length} verified
              </p>
            </div>
            
            <div className="text-center p-6 bg-purple-50 rounded-lg">
              <h3 className="text-lg font-semibold text-purple-800 mb-2">Average Rating</h3>
              <p className="text-3xl font-bold text-purple-600">
                {(doctors.reduce((sum, d) => sum + d.rating, 0) / doctors.length).toFixed(1)}
              </p>
              <p className="text-sm text-purple-600">
                Across all doctors
              </p>
            </div>
          </div>
        </div>

        {/* Export Options */}
        <div className="card mt-8">
          <h2 className="text-xl font-bold text-gray-800 mb-6">Export Reports</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <button className="btn-secondary flex items-center justify-center">
              <FaDownload className="mr-2" />
              Appointments Report
            </button>
            <button className="btn-secondary flex items-center justify-center">
              <FaDownload className="mr-2" />
              Revenue Report
            </button>
            <button className="btn-secondary flex items-center justify-center">
              <FaDownload className="mr-2" />
              User Analytics
            </button>
            <button className="btn-secondary flex items-center justify-center">
              <FaDownload className="mr-2" />
              System Summary
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Reports