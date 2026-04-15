import axios from 'axios';

const BASE_URL = 'http://localhost:8080/api';

// Auth APIs
export const login = (credentials) => {
  return axios.post(`${BASE_URL}/auth/login`, credentials);
};

export const register = (userData) => {
  return axios.post(`${BASE_URL}/auth/register`, userData);
};

// Doctor APIs
export const getAllDoctors = () => {
  return axios.get(`${BASE_URL}/doctors`);
};

export const searchDoctors = (params) => {
  return axios.get(`${BASE_URL}/doctors/search`, { params });
};

export const getDoctorById = (id) => {
  return axios.get(`${BASE_URL}/doctors/${id}`);
};

export const updateDoctor = (id, doctor) => {
  return axios.put(`${BASE_URL}/doctors/${id}`, doctor);
};

export const verifyDoctor = (id) => {
  return axios.put(`${BASE_URL}/doctors/${id}/verify`);
};

export const getDoctorEarnings = (id) => {
  return axios.get(`${BASE_URL}/doctors/${id}/earnings`);
};

// Appointment APIs
export const getAllAppointments = () => {
  return axios.get(`${BASE_URL}/appointments`);
};

export const getPatientAppointments = (patientId) => {
  return axios.get(`${BASE_URL}/appointments/patient/${patientId}`);
};

export const getDoctorAppointments = (doctorId) => {
  return axios.get(`${BASE_URL}/appointments/doctor/${doctorId}`);
};

export const bookAppointment = (appointment) => {
  return axios.post(`${BASE_URL}/appointments`, appointment);
};

export const updateAppointmentStatus = (id, status) => {
  return axios.put(`${BASE_URL}/appointments/${id}/status`, { status });
};

export const cancelAppointment = (id) => {
  return axios.delete(`${BASE_URL}/appointments/${id}`);
};

export const getAppointmentStats = () => {
  return axios.get(`${BASE_URL}/appointments/stats`);
};

// Patient APIs
export const getAllPatients = () => {
  return axios.get(`${BASE_URL}/patients`);
};

export const getPatientById = (id) => {
  return axios.get(`${BASE_URL}/patients/${id}`);
};

export const updatePatient = (id, patient) => {
  return axios.put(`${BASE_URL}/patients/${id}`, patient);
};

export const getPatientMedicalRecords = (id) => {
  return axios.get(`${BASE_URL}/patients/${id}/medical-records`);
};