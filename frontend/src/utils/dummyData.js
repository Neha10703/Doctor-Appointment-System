// Dummy data matching SQL database structure

export const users = [
  { id: 1, email: 'john.doe@email.com', password: 'password123', role: 'patient' },
  { id: 2, email: 'jane.smith@email.com', password: 'password123', role: 'patient' },
  { id: 3, email: 'dr.sarah@hospital.com', password: 'password123', role: 'doctor' },
  { id: 4, email: 'dr.rajesh@hospital.com', password: 'password123', role: 'doctor' },
  { id: 5, email: 'dr.priya@hospital.com', password: 'password123', role: 'doctor' },
  { id: 6, email: 'admin@medicare.com', password: 'password123', role: 'admin' }
]

export const patients = [
  {
    id: 1,
    user_id: 1,
    name: 'John Doe',
    phone: '+91 98765 43220',
    age: 35,
    gender: 'Male',
    blood_group: 'O+',
    address: '123 Main St, Mumbai',
    emergency_contact: '+91 98765 43221',
    medical_history: 'Hypertension, Diabetes',
    allergies: 'Penicillin'
  },
  {
    id: 2,
    user_id: 2,
    name: 'Jane Smith',
    phone: '+91 98765 43222',
    age: 28,
    gender: 'Female',
    blood_group: 'A+',
    address: '456 Oak Ave, Delhi',
    emergency_contact: '+91 98765 43223',
    medical_history: 'Asthma',
    allergies: 'None'
  }
]

export const doctors = [
  {
    id: 1,
    user_id: 3,
    name: 'Dr. Sarah Johnson',
    specialty: 'Cardiology',
    experience: '15 years',
    rating: 4.8,
    fees: 500,
    location: 'Mumbai',
    education: 'MBBS, MD Cardiology',
    phone: '+91 98765 43210',
    image_url: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=300&h=300&fit=crop&crop=face',
    availability: ['09:00', '10:00', '11:00', '14:00', '15:00'],
    is_verified: true
  },
  {
    id: 2,
    user_id: 4,
    name: 'Dr. Rajesh Kumar',
    specialty: 'Neurology',
    experience: '12 years',
    rating: 4.9,
    fees: 600,
    location: 'Delhi',
    education: 'MBBS, DM Neurology',
    phone: '+91 98765 43211',
    image_url: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=300&h=300&fit=crop&crop=face',
    availability: ['10:00', '11:00', '16:00', '17:00'],
    is_verified: true
  },
  {
    id: 3,
    user_id: 5,
    name: 'Dr. Priya Sharma',
    specialty: 'Dermatology',
    experience: '8 years',
    rating: 4.7,
    fees: 400,
    location: 'Pune',
    education: 'MBBS, MD Dermatology',
    phone: '+91 98765 43212',
    image_url: 'https://images.unsplash.com/photo-1594824475317-29bb4b71e0dc?w=300&h=300&fit=crop&crop=face',
    availability: ['09:00', '10:00', '14:00', '15:00', '16:00'],
    is_verified: true
  }
]

export const appointments = [
  {
    id: 1,
    patient_id: 1,
    doctor_id: 1,
    appointment_date: '2024-01-15',
    appointment_time: '10:00',
    status: 'confirmed',
    type: 'consultation',
    reason: 'Chest pain checkup',
    fees: 500,
    patient_name: 'John Doe',
    doctor_name: 'Dr. Sarah Johnson',
    specialty: 'Cardiology'
  },
  {
    id: 2,
    patient_id: 1,
    doctor_id: 2,
    appointment_date: '2024-01-20',
    appointment_time: '14:00',
    status: 'pending',
    type: 'follow-up',
    reason: 'Headache consultation',
    fees: 600,
    patient_name: 'John Doe',
    doctor_name: 'Dr. Rajesh Kumar',
    specialty: 'Neurology'
  },
  {
    id: 3,
    patient_id: 2,
    doctor_id: 1,
    appointment_date: '2024-01-18',
    appointment_time: '11:00',
    status: 'completed',
    type: 'consultation',
    reason: 'Regular checkup',
    fees: 500,
    patient_name: 'Jane Smith',
    doctor_name: 'Dr. Sarah Johnson',
    specialty: 'Cardiology'
  },
  {
    id: 4,
    patient_id: 1,
    doctor_id: 3,
    appointment_date: '2024-01-25',
    appointment_time: '09:00',
    status: 'confirmed',
    type: 'consultation',
    reason: 'Skin rash examination',
    fees: 400,
    patient_name: 'John Doe',
    doctor_name: 'Dr. Priya Sharma',
    specialty: 'Dermatology'
  },
  {
    id: 5,
    patient_id: 2,
    doctor_id: 2,
    appointment_date: '2024-01-22',
    appointment_time: '16:00',
    status: 'pending',
    type: 'consultation',
    reason: 'Migraine treatment',
    fees: 600,
    patient_name: 'Jane Smith',
    doctor_name: 'Dr. Rajesh Kumar',
    specialty: 'Neurology'
  }
]

export const prescriptions = [
  {
    id: 1,
    appointment_id: 3,
    patient_id: 2,
    doctor_id: 1,
    medicines: [
      { name: 'Aspirin', dosage: '75mg', frequency: 'Once daily', duration: '30 days' },
      { name: 'Metformin', dosage: '500mg', frequency: 'Twice daily', duration: '30 days' }
    ],
    instructions: 'Take medicines after meals. Follow up in 2 weeks.',
    created_at: '2024-01-18'
  },
  {
    id: 2,
    appointment_id: 1,
    patient_id: 1,
    doctor_id: 1,
    medicines: [
      { name: 'Atorvastatin', dosage: '20mg', frequency: 'Once daily', duration: '30 days' }
    ],
    instructions: 'Take at bedtime. Avoid grapefruit juice.',
    created_at: '2024-01-15'
  }
]

export const payments = [
  {
    id: 1,
    appointment_id: 3,
    amount: 500,
    payment_method: 'upi',
    status: 'completed',
    transaction_id: 'TXN123456789'
  },
  {
    id: 2,
    appointment_id: 1,
    amount: 500,
    payment_method: 'card',
    status: 'completed',
    transaction_id: 'TXN987654321'
  },
  {
    id: 3,
    appointment_id: 2,
    amount: 600,
    payment_method: 'upi',
    status: 'pending',
    transaction_id: 'TXN456789123'
  }
]

export const earnings = [
  {
    month: 'January 2024',
    totalEarnings: 45000,
    appointments: 90,
    avgFee: 500
  },
  {
    month: 'December 2023',
    totalEarnings: 52000,
    appointments: 104,
    avgFee: 500
  }
]

export const systemStats = {
  totalUsers: 6,
  totalDoctors: 3,
  totalAppointments: 5,
  totalRevenue: 2100,
  monthlyGrowth: 12.5
}