import { useState } from 'react'

function AppointmentModal({ doctor, onClose, onSubmit }) {
  const [formData, setFormData] = useState({
    date: '',
    time: '',
    reason: ''
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    onSubmit(formData)
  }

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3>Book Appointment</h3>
          <button className="close-btn" onClick={onClose}>×</button>
        </div>
        
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Doctor:</label>
            <input type="text" value={doctor.name} readOnly />
          </div>
          
          <div className="form-group">
            <label>Date:</label>
            <input
              type="date"
              value={formData.date}
              onChange={(e) => handleChange('date', e.target.value)}
              required
            />
          </div>
          
          <div className="form-group">
            <label>Time:</label>
            <select
              value={formData.time}
              onChange={(e) => handleChange('time', e.target.value)}
              required
            >
              <option value="">Select Time</option>
              <option value="09:00">09:00 AM</option>
              <option value="10:00">10:00 AM</option>
              <option value="11:00">11:00 AM</option>
              <option value="14:00">02:00 PM</option>
              <option value="15:00">03:00 PM</option>
              <option value="16:00">04:00 PM</option>
            </select>
          </div>
          
          <div className="form-group">
            <label>Reason for visit:</label>
            <textarea
              value={formData.reason}
              onChange={(e) => handleChange('reason', e.target.value)}
              rows="3"
              placeholder="Brief description of your concern"
            />
          </div>
          
          <button type="submit" className="btn-primary">Book Appointment</button>
        </form>
      </div>
    </div>
  )
}

export default AppointmentModal