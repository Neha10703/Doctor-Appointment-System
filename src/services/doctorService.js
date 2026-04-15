import { doctors, appointments, earnings } from '../utils/dummyData'

export const getAllDoctors = async () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ data: doctors })
    }, 300)
  })
}

export const searchDoctors = async (params) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      let filteredDoctors = doctors
      
      if (params.specialty) {
        filteredDoctors = filteredDoctors.filter(d => 
          d.specialty.toLowerCase().includes(params.specialty.toLowerCase())
        )
      }
      
      if (params.location) {
        filteredDoctors = filteredDoctors.filter(d => 
          d.location.toLowerCase().includes(params.location.toLowerCase())
        )
      }
      
      if (params.name) {
        filteredDoctors = filteredDoctors.filter(d => 
          d.name.toLowerCase().includes(params.name.toLowerCase())
        )
      }
      
      resolve({ data: filteredDoctors })
    }, 300)
  })
}

export const getDoctorById = async (id) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const doctor = doctors.find(d => d.id === parseInt(id))
      if (doctor) {
        resolve({ data: doctor })
      } else {
        reject({ response: { data: { message: 'Doctor not found' } } })
      }
    }, 300)
  })
}

export const updateDoctor = async (id, doctorData) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const index = doctors.findIndex(d => d.id === parseInt(id))
      if (index !== -1) {
        doctors[index] = { ...doctors[index], ...doctorData }
        resolve({ data: doctors[index] })
      }
    }, 300)
  })
}

export const verifyDoctor = async (id) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const index = doctors.findIndex(d => d.id === parseInt(id))
      if (index !== -1) {
        doctors[index].is_verified = true
        resolve({ data: doctors[index] })
      }
    }, 300)
  })
}

export const getDoctorEarnings = async (id) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ data: earnings })
    }, 300)
  })
}

export const getDoctorAppointments = async (id) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const doctorAppointments = appointments.filter(a => a.doctor_id === parseInt(id))
      resolve({ data: doctorAppointments })
    }, 300)
  })
}