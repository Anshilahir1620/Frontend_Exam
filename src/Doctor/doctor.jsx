import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'

const BASE_URL = import.meta.env.VITE_API_URL

export default function DoctorHome() {
  const [queue, setQueue] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const navigate = useNavigate()

  const authHeaders = () => {
    const token = localStorage.getItem('auth_token') || localStorage.getItem('token')
    return token ? { Authorization: `Bearer ${token}` } : {}
  }

  const loadQueue = async () => {
    setError('')
    setLoading(true)
    try {
      const urls = [`${BASE_URL}/doctor/queue`, `${BASE_URL}/queue`]
      let response = null
      let lastError = null

      for (const url of urls) {
        try {
          response = await axios.get(url, { headers: authHeaders() })
          break
        } catch (err) {
          if (err?.response?.status === 404) {
            lastError = err
            continue
          }
          throw err
        }
      }

      if (!response) {
        throw lastError || new Error('Queue endpoint not found')
      }

      setQueue(response.data?.queue || response.data || [])
    } catch (err) {
      const data = err?.response?.data
      setError(data?.message || data?.error || err?.message || 'Failed to load queue')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadQueue()
  }, [])

  return (
    <div className="min-vh-100 bg-white">
      <div className="container py-5">
        <div className="d-flex align-items-center justify-content-between mb-4 border-bottom pb-3">
          <div>
            <h1 className="h4 fw-bold text-dark mb-1">Today's Queue</h1>
            <p className="text-muted small mb-0">Manage patient appointments</p>
          </div>
        </div>

        {error && (
          <div className="alert alert-danger rounded-0 border-0 bg-danger bg-opacity-10 text-danger mb-4" role="alert">
            {error}
          </div>
        )}

        <div className="card border rounded-0">
          <div className="card-body p-0">
            {queue.length > 0 ? (
              <div className="table-responsive">
                <table className="table table-hover mb-0">
                  <thead className="bg-light">
                    <tr>
                      <th className="ps-4 border-0 small text-muted text-uppercase fw-semibold py-3">Token</th>
                      <th className="border-0 small text-muted text-uppercase fw-semibold py-3">Patient</th>
                      <th className="border-0 small text-muted text-uppercase fw-semibold py-3">Status</th>
                      <th className="border-0 small text-muted text-uppercase fw-semibold py-3">Appointment ID</th>
                      <th className="text-end pe-4 border-0 small text-muted text-uppercase fw-semibold py-3">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {queue.map((item, index) => (
                      <tr key={item.id || item._id || index}>
                        <td className="ps-4 align-middle fw-medium">
                          {item.tokenNumber || item.queueEntry?.tokenNumber || '-'}
                        </td>
                        <td className="align-middle">
                          {item.patientName || item.patient || item.appointment?.patient?.name || '-'}
                        </td>
                        <td className="align-middle">
                          <span className="badge border text-dark bg-transparent text-uppercase small">
                            {item.status || item.queueEntry?.status || 'in_progress'}
                          </span>
                        </td>
                        <td className="align-middle small text-muted">
                          {item.appointmentId || item.appointment?.id || '-'}
                        </td>
                        <td className="text-end pe-4 align-middle">
                          <div className="d-flex justify-content-end gap-2">
                            <button
                              className="btn btn-dark btn-sm rounded-0 px-3"
                              onClick={() =>
                                navigate(
                                  `/doctor/prescription?appointmentId=${
                                    item.appointmentId || item.appointment?.id || ''
                                  }`
                                )
                              }
                            >
                              Prescribe
                            </button>
                            <button
                              className="btn btn-outline-dark btn-sm rounded-0 px-3"
                              onClick={() =>
                                navigate(
                                  `/doctor/report?appointmentId=${
                                    item.appointmentId || item.appointment?.id || ''
                                  }`
                                )
                              }
                            >
                              Report
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="p-5 text-center text-muted small">
                {loading ? 'Loading queue...' : 'No patients in the queue at the moment.'}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

