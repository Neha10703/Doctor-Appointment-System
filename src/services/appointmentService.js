import { appointments, systemStats } from '../utils/dummyData'

export const getAllAppointments = async () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ data: appointments })
    }, 300)
  })
}

export const getPatientAppointments = async (patientId) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const patientAppointments = appointments.filter(a => a.patient_id === parseInt(patientId))
      resolve({ data: patientAppointments })
    }, 300)
  })
}

export const getDoctorAppointments = async (doctorId) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const doctorAppointments = appointments.filter(a => a.doctor_id === parseInt(doctorId))
      resolve({ data: doctorAppointments })
    }, 300)
  })
}

export const bookAppointment = async (appointment) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const newAppointment = {
        id: appointments.length + 1,
        ...appointment,
        status: 'pending'
      }
      appointments.push(newAppointment)
      resolve({ data: newAppointment })
    }, 500)
  })
}

export const updateAppointmentStatus = async (id, status) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const index = appointments.findIndex(a => a.id === parseInt(id))
      if (index !== -1) {
        appointments[index].status = status
        resolve({ data: appointments[index] })
      }
    }, 300)
  })
}

export const cancelAppointment = async (id) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const index = appointments.findIndex(a => a.id === parseInt(id))
      if (index !== -1) {
        appointments.splice(index, 1)
        resolve({ data: { message: 'Appointment cancelled' } })
      }
    }, 300)
  })
}

export const getAppointmentStats = async () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ data: systemStats })
    }, 300)
  })
}