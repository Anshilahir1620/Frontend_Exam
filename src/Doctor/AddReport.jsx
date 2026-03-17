import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import axios from 'axios'

const BASE_URL = import.meta.env.VITE_API_URL

export default function AddReport() {
  const [searchParams] = useSearchParams()
  const [appointmentId, setAppointmentId] = useState('')
  const [diagnosis, setDiagnosis] = useState('')
  const [testRecommended, setTestRecommended] = useState('')
  const [remarks, setRemarks] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const authHeaders = () => {
    const token = localStorage.getItem('auth_token') || localStorage.getItem('token')
    return token ? { Authorization: `Bearer ${token}` } : {}
  }

  useEffect(() => {
    const id = searchParams.get('appointmentId')
    if (id) {
      setAppointmentId(id)
    }
  }, [searchParams])

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')
    setSuccess('')
    setLoading(true)
    try {
      const payload = {
        appointmentId,
        diagnosis,
        testRecommended,
        remarks,
      }
      await axios.post(`${BASE_URL}/reports/${appointmentId}`, payload, {
        headers: authHeaders(),
      })
      setSuccess('Report saved successfully.')
      setDiagnosis('')
      setTestRecommended('')
      setRemarks('')
    } catch (err) {
      const data = err?.response?.data
      setError(
        data?.message || data?.error || err?.message || 'Failed to save report'
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-vh-100 bg-white">
      <div className="container py-5">
        <div className="mb-4 border-bottom pb-3">
          <h1 className="h4 fw-bold text-dark mb-1">Add Medical Report</h1>
          <p className="text-muted small mb-0">Record diagnosis and test recommendations</p>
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
            <form onSubmit={handleSubmit}>
              <div className="mb-4">
                <label className="form-label small text-muted fw-semibold text-uppercase">Appointment ID</label>
                <input
                  className="form-control rounded-0"
                  value={appointmentId}
                  onChange={(event) => setAppointmentId(event.target.value)}
                  required
                />
              </div>

              <div className="mb-4">
                <label className="form-label small text-muted fw-semibold text-uppercase">Diagnosis *</label>
                <input
                  className="form-control rounded-0"
                  value={diagnosis}
                  onChange={(event) => setDiagnosis(event.target.value)}
                  required
                />
              </div>

              <div className="mb-4">
                <label className="form-label small text-muted fw-semibold text-uppercase">Test Recommended (Optional)</label>
                <input
                  className="form-control rounded-0"
                  placeholder="e.g. Blood Test, X-Ray"
                  value={testRecommended}
                  onChange={(event) => setTestRecommended(event.target.value)}
                />
              </div>

              <div className="mb-4 border-top pt-4">
                <label className="form-label small text-muted fw-semibold text-uppercase">Remarks (Optional)</label>
                <textarea
                  className="form-control rounded-0"
                  rows={3}
                  placeholder="e.g. Rest for 3 days, avoid heavy lifting"
                  value={remarks}
                  onChange={(event) => setRemarks(event.target.value)}
                />
              </div>

              <button className="btn btn-dark w-100 rounded-0 py-2" disabled={loading}>
                {loading ? 'Saving...' : 'Save Report'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}

