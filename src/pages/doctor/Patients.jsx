import { useState } from 'react'
import { FaUser, FaSearch, FaEye, FaPrescriptionBottleAlt, FaHistory } from 'react-icons/fa'
import { appointments, patients, prescriptions } from '../../utils/dummyData'

const Patients = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedPatient, setSelectedPatient] = useState(null)
  
  // Get patients who have appointments with current doctor (doctor_id = 1)
  const doctorAppointments = appointments.filter(apt => apt.doctor_id === 1)
  const doctorPatients = patients.filter(patient => 
    doctorAppointments.some(apt => apt.patient_id === patient.id)
  )

  const filteredPatients = doctorPatients.filter(patient =>
    patient.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    patient.phone.includes(searchTerm)
  )

  const getPatientAppointments = (patientId) => {
    return appointments.filter(apt => apt.patient_id === patientId && apt.doctor_id === 1)
  }

  const getPatientPrescriptions = (patientId) => {
    return prescriptions.filter(pres => pres.patient_id === patientId && pres.doctor_id === 1)
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-800 mb-8">Patient Records</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Patient List */}
          <div className="lg:col-span-1">
            <div className="card">
              <div className="mb-4">
                <div className="relative">
                  <FaSearch className="absolute left-3 top-3 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search patients..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="input-field pl-10"
                  />
                </div>
              </div>

              <div className="space-y-3">
                {filteredPatients.map(patient => (
                  <div
                    key={patient.id}
                    onClick={() => setSelectedPatient(patient)}
                    className={`p-4 rounded-lg cursor-pointer transition-colors ${
                      selectedPatient?.id === patient.id
                        ? 'bg-primary-100 border-primary-300'
                        : 'bg-gray-50 hover:bg-gray-100'
                    }`}
                  >
                    <div className="flex items-center">
                      <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center mr-3">
                        <FaUser className="text-primary-500" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-800">{patient.name}</h3>
                        <p className="text-sm text-gray-600">{patient.phone}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Patient Details */}
          <div className="lg:col-span-2">
            {selectedPatient ? (
              <div className="space-y-6">
                {/* Patient Info */}
                <div className="card">
                  <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
                    <FaUser className="mr-3 text-primary-500" />
                    Patient Information
                  </h2>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700">Name</label>
                      <p className="text-gray-800">{selectedPatient.name}</p>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700">Age</label>
                      <p className="text-gray-800">{selectedPatient.age} years</p>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700">Gender</label>
                      <p className="text-gray-800">{selectedPatient.gender}</p>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700">Blood Group</label>
                      <p className="text-gray-800">{selectedPatient.blood_group}</p>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700">Phone</label>
                      <p className="text-gray-800">{selectedPatient.phone}</p>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700">Emergency Contact</label>
                      <p className="text-gray-800">{selectedPatient.emergency_contact}</p>
                    </div>
                    <div className="md:col-span-2">
                      <label className="block text-sm font-medium text-gray-700">Address</label>
                      <p className="text-gray-800">{selectedPatient.address}</p>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700">Medical History</label>
                      <p className="text-gray-800">{selectedPatient.medical_history}</p>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700">Allergies</label>
                      <p className="text-gray-800">{selectedPatient.allergies}</p>
                    </div>
                  </div>
                </div>

                {/* Appointment History */}
                <div className="card">
                  <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
                    <FaHistory className="mr-3 text-secondary-500" />
                    Appointment History
                  </h2>
                  
                  <div className="space-y-3">
                    {getPatientAppointments(selectedPatient.id).map(appointment => (
                      <div key={appointment.id} className="p-4 bg-gray-50 rounded-lg">
                        <div className="flex justify-between items-start">
                          <div>
                            <p className="font-medium text-gray-800">{appointment.appointment_date} at {appointment.appointment_time}</p>
                            <p className="text-sm text-gray-600">{appointment.reason}</p>
                            <p className="text-sm text-gray-600">Type: {appointment.type}</p>
                          </div>
                          <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                            appointment.status === 'completed' ? 'bg-green-100 text-green-800' :
                            appointment.status === 'confirmed' ? 'bg-blue-100 text-blue-800' :
                            'bg-yellow-100 text-yellow-800'
                          }`}>
                            {appointment.status}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Prescriptions */}
                <div className="card">
                  <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
                    <FaPrescriptionBottleAlt className="mr-3 text-accent-500" />
                    Prescriptions
                  </h2>
                  
                  <div className="space-y-4">
                    {getPatientPrescriptions(selectedPatient.id).map(prescription => (
                      <div key={prescription.id} className="p-4 bg-gray-50 rounded-lg">
                        <div className="flex justify-between items-start mb-3">
                          <h3 className="font-medium text-gray-800">Prescription #{prescription.id}</h3>
                          <span className="text-sm text-gray-600">{prescription.created_at}</span>
                        </div>
                        
                        <div className="space-y-2">
                          <h4 className="font-medium text-gray-700">Medicines:</h4>
                          {prescription.medicines.map((medicine, index) => (
                            <div key={index} className="bg-white p-3 rounded border">
                              <p className="font-medium">{medicine.name} - {medicine.dosage}</p>
                              <p className="text-sm text-gray-600">{medicine.frequency} for {medicine.duration}</p>
                            </div>
                          ))}
                        </div>
                        
                        <div className="mt-3">
                          <h4 className="font-medium text-gray-700">Instructions:</h4>
                          <p className="text-gray-600">{prescription.instructions}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <div className="card text-center py-12">
                <FaEye className="text-4xl text-gray-400 mx-auto mb-4" />
                <p className="text-gray-500 text-lg">Select a patient to view their records</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Patients