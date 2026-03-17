import { useEffect, useState } from 'react'
import axios from 'axios'
import AppointmentsDetails from './AppointmentsDetails'

const BASE_URL = import.meta.env.VITE_API_URL

const formatDate = (value) => {
  if (!value) return '-'
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return value
  return date.toLocaleDateString(undefined, {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  })
}

export default function MyAppointments() {
  const [appointments, setAppointments] = useState([])
  const [selectedAppointment, setSelectedAppointment] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const authHeaders = () => {
    const token = localStorage.getItem('auth_token') || localStorage.getItem('token')
    return token ? { Authorization: `Bearer ${token}` } : {}
  }

  const handleListAppointments = async () => {
    setError('')
    setLoading(true)
    try {
      const response = await axios.get(`${BASE_URL}/appointments/my`, {
        headers: authHeaders(),
      })
      setAppointments(response.data?.appointments || response.data || [])
    } catch (err) {
      const data = err?.response?.data
      setError(
        data?.message || data?.error || err?.message || 'Failed to load appointments'
      )
    } finally {
      setLoading(false)
    }
  }

  const handleViewDetails = async (appointment) => {
    setError('')
    setLoading(true)
    try {
      const id = appointment?.id || appointment?._id
      if (!id) {
        setSelectedAppointment(appointment)
        return
      }
      const response = await axios.get(`${BASE_URL}/appointments/${id}`, {
        headers: authHeaders(),
      })
      setSelectedAppointment(response.data?.appointment || response.data)
    } catch (err) {
      const data = err?.response?.data
      setError(
        data?.message || data?.error || err?.message || 'Failed to load details'
      )
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    handleListAppointments()
  }, [])

  return (
    <div className="min-vh-100 bg-white">
      <div className="container py-5">
        <div className="mb-4 border-bottom pb-3">
          <h1 className="h4 fw-bold text-dark mb-1">My Appointments</h1>
          <p className="text-muted small mb-0">View all your scheduled appointments</p>
        </div>

        {error && (
          <div className="alert alert-danger rounded-0 border-0 bg-danger bg-opacity-10 text-danger mb-4" role="alert">
            {error}
          </div>
        )}

        {selectedAppointment ? (
          <AppointmentsDetails
            appointment={selectedAppointment}
            onBack={() => setSelectedAppointment(null)}
          />
        ) : appointments.length > 0 ? (
          <div className="card border rounded-0">
            <div className="card-body p-0">
              <div className="table-responsive">
                <table className="table table-hover mb-0">
                  <thead className="bg-light">
                    <tr>
                      <th className="ps-4 border-0 small text-muted text-uppercase fw-semibold py-3">Date</th>
                      <th className="border-0 small text-muted text-uppercase fw-semibold py-3">Time</th>
                      <th className="border-0 small text-muted text-uppercase fw-semibold py-3">Token</th>
                      <th className="border-0 small text-muted text-uppercase fw-semibold py-3">Status</th>
                      <th className="text-end pe-4 border-0 small text-muted text-uppercase fw-semibold py-3">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {appointments.map((appt, index) => (
                      <tr key={appt.id || appt._id || index}>
                        <td className="ps-4 align-middle text-dark fw-medium">
                          {formatDate(appt.appointmentDate || appt.date)}
                        </td>
                        <td className="align-middle text-muted small">
                          {appt.timeSlot || appt.time || '-'}
                        </td>
                        <td className="align-middle fw-medium">
                          {appt.queueEntry?.tokenNumber || appt.token || appt.tokenNumber || '-'}
                        </td>
                        <td className="align-middle">
                          <span className="badge border text-dark bg-transparent text-uppercase small">
                            {appt.queueEntry?.status || appt.status || 'waiting'}
                          </span>
                        </td>
                        <td className="text-end pe-4 align-middle">
                          <button
                            className="btn btn-dark btn-sm rounded-0 px-3"
                            onClick={() => handleViewDetails(appt)}
                            disabled={loading}
                          >
                            View Details
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        ) : (
          <div className="p-5 text-center text-muted small border bg-light">
            No appointments loaded yet.
          </div>
        )}
      </div>
    </div>
  )
}

