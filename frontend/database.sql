-- Doctor Appointment System Database

-- Create Database
CREATE DATABASE doctor_appointment_system;
USE doctor_appointment_system;

-- Users Table (for authentication)
CREATE TABLE users (
    id INT PRIMARY KEY AUTO_INCREMENT,
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    role ENUM('patient', 'doctor', 'admin') NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Patients Table
CREATE TABLE patients (
    id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT,
    name VARCHAR(255) NOT NULL,
    phone VARCHAR(20),
    age INT,
    gender ENUM('Male', 'Female', 'Other'),
    blood_group VARCHAR(5),
    address TEXT,
    emergency_contact VARCHAR(20),
    medical_history TEXT,
    allergies TEXT,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Doctors Table
CREATE TABLE doctors (
    id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT,
    name VARCHAR(255) NOT NULL,
    specialty VARCHAR(100) NOT NULL,
    experience VARCHAR(50),
    rating DECIMAL(2,1) DEFAULT 0,
    fees INT NOT NULL,
    location VARCHAR(100),
    education TEXT,
    phone VARCHAR(20),
    image_url TEXT,
    availability JSON,
    is_verified BOOLEAN DEFAULT FALSE,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Appointments Table
CREATE TABLE appointments (
    id INT PRIMARY KEY AUTO_INCREMENT,
    patient_id INT,
    doctor_id INT,
    appointment_date DATE NOT NULL,
    appointment_time TIME NOT NULL,
    status ENUM('pending', 'confirmed', 'completed', 'cancelled') DEFAULT 'pending',
    type ENUM('consultation', 'follow-up', 'emergency') DEFAULT 'consultation',
    reason TEXT,
    fees INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (patient_id) REFERENCES patients(id) ON DELETE CASCADE,
    FOREIGN KEY (doctor_id) REFERENCES doctors(id) ON DELETE CASCADE
);

-- Prescriptions Table
CREATE TABLE prescriptions (
    id INT PRIMARY KEY AUTO_INCREMENT,
    appointment_id INT,
    patient_id INT,
    doctor_id INT,
    medicines JSON,
    instructions TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (appointment_id) REFERENCES appointments(id) ON DELETE CASCADE,
    FOREIGN KEY (patient_id) REFERENCES patients(id) ON DELETE CASCADE,
    FOREIGN KEY (doctor_id) REFERENCES doctors(id) ON DELETE CASCADE
);

-- Payments Table
CREATE TABLE payments (
    id INT PRIMARY KEY AUTO_INCREMENT,
    appointment_id INT,
    amount INT NOT NULL,
    payment_method ENUM('card', 'upi', 'cash') NOT NULL,
    status ENUM('pending', 'completed', 'failed') DEFAULT 'pending',
    transaction_id VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (appointment_id) REFERENCES appointments(id) ON DELETE CASCADE
);

-- Insert Sample Data

-- Users
INSERT INTO users (email, password, role) VALUES
('john.doe@email.com', 'hashed_password_1', 'patient'),
('jane.smith@email.com', 'hashed_password_2', 'patient'),
('dr.sarah@hospital.com', 'hashed_password_3', 'doctor'),
('dr.rajesh@hospital.com', 'hashed_password_4', 'doctor'),
('dr.priya@hospital.com', 'hashed_password_5', 'doctor'),
('admin@medicare.com', 'hashed_password_6', 'admin');

-- Patients
INSERT INTO patients (user_id, name, phone, age, gender, blood_group, address, emergency_contact, medical_history, allergies) VALUES
(1, 'John Doe', '+91 98765 43220', 35, 'Male', 'O+', '123 Main St, Mumbai', '+91 98765 43221', 'Hypertension, Diabetes', 'Penicillin'),
(2, 'Jane Smith', '+91 98765 43222', 28, 'Female', 'A+', '456 Oak Ave, Delhi', '+91 98765 43223', 'Asthma', 'None');

-- Doctors
INSERT INTO doctors (user_id, name, specialty, experience, rating, fees, location, education, phone, image_url, availability, is_verified) VALUES
(3, 'Dr. Sarah Johnson', 'Cardiology', '15 years', 4.8, 500, 'Mumbai', 'MBBS, MD Cardiology', '+91 98765 43210', 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=300&h=300&fit=crop&crop=face', '["09:00", "10:00", "11:00", "14:00", "15:00"]', TRUE),
(4, 'Dr. Rajesh Kumar', 'Neurology', '12 years', 4.9, 600, 'Delhi', 'MBBS, DM Neurology', '+91 98765 43211', 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=300&h=300&fit=crop&crop=face', '["10:00", "11:00", "16:00", "17:00"]', TRUE),
(5, 'Dr. Priya Sharma', 'Dermatology', '8 years', 4.7, 400, 'Pune', 'MBBS, MD Dermatology', '+91 98765 43212', 'https://images.unsplash.com/photo-1594824475317-29bb4b71e0dc?w=300&h=300&fit=crop&crop=face', '["09:00", "10:00", "14:00", "15:00", "16:00"]', TRUE);

-- Appointments
INSERT INTO appointments (patient_id, doctor_id, appointment_date, appointment_time, status, type, reason, fees) VALUES
(1, 1, '2024-01-15', '10:00:00', 'confirmed', 'consultation', 'Chest pain checkup', 500),
(1, 2, '2024-01-20', '14:00:00', 'pending', 'follow-up', 'Headache consultation', 600),
(2, 1, '2024-01-18', '11:00:00', 'completed', 'consultation', 'Regular checkup', 500),
(1, 3, '2024-01-25', '09:00:00', 'confirmed', 'consultation', 'Skin rash examination', 400),
(2, 2, '2024-01-22', '16:00:00', 'pending', 'consultation', 'Migraine treatment', 600);

-- Prescriptions
INSERT INTO prescriptions (appointment_id, patient_id, doctor_id, medicines, instructions) VALUES
(3, 2, 1, '[{"name": "Aspirin", "dosage": "75mg", "frequency": "Once daily", "duration": "30 days"}, {"name": "Metformin", "dosage": "500mg", "frequency": "Twice daily", "duration": "30 days"}]', 'Take medicines after meals. Follow up in 2 weeks.'),
(1, 1, 1, '[{"name": "Atorvastatin", "dosage": "20mg", "frequency": "Once daily", "duration": "30 days"}]', 'Take at bedtime. Avoid grapefruit juice.');

-- Payments
INSERT INTO payments (appointment_id, amount, payment_method, status, transaction_id) VALUES
(3, 500, 'upi', 'completed', 'TXN123456789'),
(1, 500, 'card', 'completed', 'TXN987654321'),
(2, 600, 'upi', 'pending', 'TXN456789123');

-- Create Indexes for better performance
CREATE INDEX idx_appointments_date ON appointments(appointment_date);
CREATE INDEX idx_appointments_doctor ON appointments(doctor_id);
CREATE INDEX idx_appointments_patient ON appointments(patient_id);
CREATE INDEX idx_doctors_specialty ON doctors(specialty);
CREATE INDEX idx_doctors_location ON doctors(location);
CREATE INDEX idx_users_email ON users(email);

-- Views for common queries
CREATE VIEW appointment_details AS
SELECT 
    a.id,
    a.appointment_date,
    a.appointment_time,
    a.status,
    a.type,
    a.reason,
    a.fees,
    p.name AS patient_name,
    p.phone AS patient_phone,
    d.name AS doctor_name,
    d.specialty,
    d.location
FROM appointments a
JOIN patients p ON a.patient_id = p.id
JOIN doctors d ON a.doctor_id = d.id;

CREATE VIEW doctor_earnings AS
SELECT 
    d.id,
    d.name,
    COUNT(a.id) AS total_appointments,
    SUM(CASE WHEN a.status = 'completed' THEN a.fees ELSE 0 END) AS total_earnings,
    AVG(CASE WHEN a.status = 'completed' THEN a.fees ELSE NULL END) AS avg_fee
FROM doctors d
LEFT JOIN appointments a ON d.id = a.doctor_id
GROUP BY d.id, d.name;