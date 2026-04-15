import { FaFileAlt, FaPrescriptionBottleAlt, FaDownload, FaEye } from 'react-icons/fa'
import { prescriptions } from '../../utils/dummyData'

const MedicalRecords = () => {
  const userPrescriptions = prescriptions.filter(p => p.patientId === 1)

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-800 mb-8">Medical Records</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Prescriptions */}
          <div className="lg:col-span-2">
            <div className="card">
              <h2 className="text-xl font-bold text-gray-800 mb-6 flex items-center">
                <FaPrescriptionBottleAlt className="mr-3 text-primary-500" />
                Prescriptions
              </h2>
              
              <div className="space-y-4">
                {userPrescriptions.map(prescription => (
                  <div key={prescription.id} className="border border-gray-200 rounded-lg p-4">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h3 className="font-semibold text-gray-800">Prescription #{prescription.id}</h3>
                        <p className="text-sm text-gray-600">Date: {prescription.date}</p>
                      </div>
                      <div className="flex space-x-2">
                        <button className="btn-secondary text-sm">
                          <FaEye className="mr-1" />
                          View
                        </button>
                        <button className="btn-primary text-sm">
                          <FaDownload className="mr-1" />
                          Download
                        </button>
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <h4 className="font-medium text-gray-700">Medicines:</h4>
                      {prescription.medicines.map((medicine, index) => (
                        <div key={index} className="bg-gray-50 p-3 rounded">
                          <p className="font-medium">{medicine.name} - {medicine.dosage}</p>
                          <p className="text-sm text-gray-600">{medicine.frequency} for {medicine.duration}</p>
                        </div>
                      ))}
                    </div>
                    
                    <div className="mt-4">
                      <h4 className="font-medium text-gray-700">Instructions:</h4>
                      <p className="text-gray-600">{prescription.instructions}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Medical History */}
          <div className="space-y-6">
            <div className="card">
              <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
                <FaFileAlt className="mr-3 text-secondary-500" />
                Medical History
              </h2>
              
              <div className="space-y-4">
                <div>
                  <h3 className="font-semibold text-gray-700">Conditions</h3>
                  <ul className="list-disc list-inside text-gray-600 mt-2">
                    <li>Hypertension</li>
                    <li>Type 2 Diabetes</li>
                  </ul>
                </div>
                
                <div>
                  <h3 className="font-semibold text-gray-700">Allergies</h3>
                  <ul className="list-disc list-inside text-gray-600 mt-2">
                    <li>Penicillin</li>
                  </ul>
                </div>
                
                <div>
                  <h3 className="font-semibold text-gray-700">Blood Group</h3>
                  <p className="text-gray-600 mt-1">O+</p>
                </div>
              </div>
            </div>

            <div className="card">
              <h2 className="text-xl font-bold text-gray-800 mb-4">Lab Reports</h2>
              
              <div className="space-y-3">
                <div className="flex justify-between items-center p-3 bg-gray-50 rounded">
                  <div>
                    <p className="font-medium">Blood Test</p>
                    <p className="text-sm text-gray-600">Jan 10, 2024</p>
                  </div>
                  <button className="btn-secondary text-sm">
                    <FaDownload />
                  </button>
                </div>
                
                <div className="flex justify-between items-center p-3 bg-gray-50 rounded">
                  <div>
                    <p className="font-medium">ECG Report</p>
                    <p className="text-sm text-gray-600">Dec 15, 2023</p>
                  </div>
                  <button className="btn-secondary text-sm">
                    <FaDownload />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default MedicalRecords