import { users, patients, doctors } from './dummyData'

export const authenticateUser = (email, password) => {
  const user = users.find(u => u.email === email && u.password === password)
  
  if (!user) {
    return { success: false, message: 'Invalid credentials' }
  }

  let userData = { ...user }
  
  // Get additional user data based on role
  if (user.role === 'patient') {
    const patientData = patients.find(p => p.user_id === user.id)
    userData = { ...userData, ...patientData }
  } else if (user.role === 'doctor') {
    const doctorData = doctors.find(d => d.user_id === user.id)
    userData = { ...userData, ...doctorData }
  }

  return {
    success: true,
    user: userData,
    role: user.role
  }
}

export const registerUser = (userData) => {
  const { email, password, role, name, phone } = userData
  
  // Check if user already exists
  const existingUser = users.find(u => u.email === email)
  if (existingUser) {
    return { success: false, message: 'User already exists' }
  }

  // Create new user
  const newUserId = users.length + 1
  const newUser = {
    id: newUserId,
    email,
    password,
    role
  }
  
  users.push(newUser)

  // Create role-specific data
  if (role === 'patient') {
    const newPatient = {
      id: patients.length + 1,
      user_id: newUserId,
      name,
      phone,
      age: null,
      gender: null,
      blood_group: null,
      address: null,
      emergency_contact: null,
      medical_history: null,
      allergies: null
    }
    patients.push(newPatient)
    return { success: true, user: { ...newUser, ...newPatient }, role }
  } else if (role === 'doctor') {
    const newDoctor = {
      id: doctors.length + 1,
      user_id: newUserId,
      name,
      phone,
      specialty: null,
      experience: null,
      rating: 0,
      fees: 0,
      location: null,
      education: null,
      image_url: null,
      availability: [],
      is_verified: false
    }
    doctors.push(newDoctor)
    return { success: true, user: { ...newUser, ...newDoctor }, role }
  }

  return { success: true, user: newUser, role }
}