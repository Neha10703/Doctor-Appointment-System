import { getPatientById as apiGetPatientById, getAllPatients as apiGetAllPatients } from './api'
import { patients, appointments, prescriptions } from '../utils/dummyData'

export const getAllPatients = async () => {
  try {
    return await apiGetAllPatients()
  } catch (error) {
    console.error('Error fetching patients:', error)
    return { data: patients }
  }
}

export const getPatientById = async (id) => {
  try {
    return await apiGetPatientById(id)
  } catch (error) {
    console.error('Error fetching patient:', error)
    const patient = patients.find(p => p.id === parseInt(id))
    if (patient) {
      return { data: patient }
    }
    throw error
  }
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