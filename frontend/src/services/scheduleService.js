import { doctors, appointments } from '../utils/dummyData'

export const updateDoctorAvailability = async (doctorId, availability) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const index = doctors.findIndex(d => d.id === parseInt(doctorId))
      if (index !== -1) {
        doctors[index].availability = availability
        resolve({ data: doctors[index] })
      }
    }, 300)
  })
}

export const getAvailableSlots = async (doctorId, date) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const doctor = doctors.find(d => d.id === parseInt(doctorId))
      if (doctor) {
        const bookedSlots = appointments
          .filter(a => a.doctor_id === parseInt(doctorId) && a.appointment_date === date)
          .map(a => a.appointment_time)
        
        const availableSlots = doctor.availability.filter(slot => !bookedSlots.includes(slot))
        resolve({ data: availableSlots })
      } else {
        resolve({ data: [] })
      }
    }, 300)
  })
}

export const checkSlotAvailability = async (doctorId, date, time) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const isBooked = appointments.some(a => 
        a.doctor_id === parseInt(doctorId) && 
        a.appointment_date === date && 
        a.appointment_time === time
      )
      resolve({ data: { available: !isBooked } })
    }, 300)
  })
}