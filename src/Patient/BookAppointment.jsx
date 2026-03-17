import { useState } from 'react'
import axios from 'axios'

const BASE_URL = import.meta.env.VITE_API_URL

export default function BookAppointment() {
  const [booking, setBooking] = useState({
    appointmentDate: '',
    timeSlot: '',
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const authHeaders = () => {
    const token = localStorage.getItem('auth_token') || localStorage.getItem('token')
    return token ? { Authorization: `Bearer ${token}` } : {}
  }

  const handleBookAppointment = async (event) => {
    event.preventDefault()
    setError('')
    setSuccess('')
    setLoading(true)
    try {
      const payload = {
        appointmentDate: booking.appointmentDate,
        timeSlot: booking.timeSlot,
      }
      await axios.post(`${BASE_URL}/appointments`, payload, {
        headers: authHeaders(),
      })
      setSuccess('Appointment booked successfully.')
      setBooking({ appointmentDate: '', timeSlot: '' })
    } catch (err) {
      const data = err?.response?.data
      setError(
        data?.message ||
          data?.error ||
          err?.message ||
          'Failed to book appointment'
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-vh-100 bg-white">
      <div className="container py-5">
        <div className="mb-4 border-bottom pb-3">
          <h1 className="h4 fw-bold text-dark mb-1">Book Appointment</h1>
          <p className="text-muted small mb-0">Schedule a visit with a doctor</p>
        </div>

        {error && (
          <div className="alert alert-danger rounded-0 border-0 bg-danger bg-opacity-10 text-danger mb-4" role="alert">
            {error}
          </div>
        )}
        {success && (
          <div className="alert alert-success rounded-0 border-0 bg-success bg-opacity-10 text-success mb-4" role="alert">
            {success}
          </div>
        )}

        <div className="card border rounded-0">
          <div className="card-body p-4 p-md-5">
            <form onSubmit={handleBookAppointment}>
              <div className="mb-4">
                <label className="form-label small text-muted fw-semibold text-uppercase">Appointment Date</label>
                <input
                  type="date"
                  className="form-control rounded-0"
                  value={booking.appointmentDate}
                  onChange={(event) =>
                    setBooking((prev) => ({
                      ...prev,
                      appointmentDate: event.target.value,
                    }))
                  }
                  required
                />
              </div>

              <div className="mb-4 border-top pt-4">
                <label className="form-label small text-muted fw-semibold text-uppercase">Time Slot</label>
                <select
                  className="form-select rounded-0"
                  value={booking.timeSlot}
                  onChange={(event) =>
                    setBooking((prev) => ({
                      ...prev,
                      timeSlot: event.target.value,
                    }))
                  }
                  required
                >
                  <option value="">Select a time slot</option>
                  <option value="09:00-09:15">09:00-09:15</option>
                  <option value="09:15-09:30">09:15-09:30</option>
                  <option value="09:30-09:45">09:30-09:45</option>
                  <option value="09:45-10:00">09:45-10:00</option>
                  <option value="10:00-10:15">10:00-10:15</option>
                  <option value="10:15-10:30">10:15-10:30</option>
                  <option value="10:30-10:45">10:30-10:45</option>
                  <option value="10:45-11:00">10:45-11:00</option>
                  <option value="11:00-11:15">11:00-11:15</option>
                  <option value="11:15-11:30">11:15-11:30</option>
                </select>
              </div>

              <button className="btn btn-dark w-100 rounded-0 py-2" disabled={loading}>
                {loading ? 'Booking...' : 'Book Appointment'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}

