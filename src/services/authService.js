import { authenticateUser, registerUser } from '../utils/auth'

export const login = async (credentials) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const result = authenticateUser(credentials.email, credentials.password)
      if (result.success) {
        resolve({ data: result })
      } else {
        reject({ response: { data: { message: result.message } } })
      }
    }, 500)
  })
}

export const register = async (userData) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const result = registerUser(userData)
      if (result.success) {
        resolve({ data: result })
      } else {
        reject({ response: { data: { message: result.message } } })
      }
    }, 500)
  })
}