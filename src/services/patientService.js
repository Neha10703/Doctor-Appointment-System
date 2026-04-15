import { patients, appointments, prescriptions } from '../utils/dummyData'

export const getAllPatients = async () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ data: patients })
    }, 300)
  })
}

export const getPatientById = async (id) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const patient = patients.find(p => p.id === parseInt(id))
      if (patient) {
        resolve({ data: patient })
      } else {
        reject({ response: { data: { message: 'Patient not found' } } })
      }
    }, 300)
  })
}

export const updatePatient = async (id, patientData) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const index = patients.findIndex(p => p.id === parseInt(id))
      if (index !== -1) {
        patients[index] = { ...patients[index], ...patientData }
        resolve({ data: patients[index] })
      }
    }, 300)
  })
}

export const getPatientMedicalRecords = async (id) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const patientPrescriptions = prescriptions.filter(p => p.patient_id === parseInt(id))
      resolve({ data: patientPrescriptions })
    }, 300)
  })
}

export const getPatientAppointments = async (id) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const patientAppointments = appointments.filter(a => a.patient_id === parseInt(id))
      resolve({ data: patientAppointments })
    }, 300)
  })
}