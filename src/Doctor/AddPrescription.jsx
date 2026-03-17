import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import axios from 'axios'

const BASE_URL = import.meta.env.VITE_API_URL

const emptyMedicine = { name: '', dosage: '', duration: '' }

export default function AddPrescription() {
  const [searchParams] = useSearchParams()
  const [appointmentId, setAppointmentId] = useState('')
  const [medicines, setMedicines] = useState([{ ...emptyMedicine }])
  const [notes, setNotes] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const authHeaders = () => {
    const token = localStorage.getItem('auth_token') || localStorage.getItem('token')
    return token ? { Authorization: `Bearer ${token}` } : {}
  }

  const handleMedicineChange = (index, field, value) => {
    setMedicines((prev) =>
      prev.map((item, idx) =>
        idx === index ? { ...item, [field]: value } : item
      )
    )
  }

  const handleAddMedicine = () => {
    setMedicines((prev) => [...prev, { ...emptyMedicine }])
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')
    setSuccess('')
    setLoading(true)
    try {
      const payload = {
        appointmentId,
        medicines,
        notes,
      }
      await axios.post(`${BASE_URL}/prescriptions/${appointmentId}`, payload, {
        headers: authHeaders(),
      })
      setSuccess('Prescription saved successfully.')
      setAppointmentId('')
      setMedicines([{ ...emptyMedicine }])
      setNotes('')
    } catch (err) {
      const data = err?.response?.data
      setError(
        data?.message ||
          data?.error ||
          err?.message ||
          'Failed to save prescription'
      )
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    const id = searchParams.get('appointmentId')
    if (id) {
      setAppointmentId(id)
    }
  }, [searchParams])

  return (
    <div className="min-vh-100 bg-white">
      <div className="container py-5">
        <div className="mb-4 border-bottom pb-3">
          <h1 className="h4 fw-bold text-dark mb-1">Add Prescription</h1>
          <p className="text-muted small mb-0">Create a new prescription for a patient</p>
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

              <div className="mb-4 border-top pt-4">
                <div className="d-flex justify-content-between align-items-center mb-3">
                  <h2 className="h6 fw-bold mb-0">Medicines</h2>
                  <button
                    type="button"
                    className="btn btn-outline-dark btn-sm rounded-0"
                    onClick={handleAddMedicine}
                  >
                    + Add Medicine
                  </button>
                </div>
                
                {medicines.map((medicine, index) => (
                  <div className="row g-3 mb-3" key={`med-${index}`}>
                    <div className="col-12 col-md-4">
                      <input
                        className="form-control rounded-0"
                        placeholder="Name (e.g. Paracetamol)"
                        value={medicine.name}
                        onChange={(event) =>
                          handleMedicineChange(index, 'name', event.target.value)
                        }
                        required
                      />
                    </div>
                    <div className="col-12 col-md-4">
                      <input
                        className="form-control rounded-0"
                        placeholder="Dosage (e.g. 500mg)"
                        value={medicine.dosage}
                        onChange={(event) =>
                          handleMedicineChange(index, 'dosage', event.target.value)
                        }
                        required
                      />
                    </div>
                    <div className="col-12 col-md-4">
                      <input
                        className="form-control rounded-0"
                        placeholder="Duration (e.g. 5 days)"
                        value={medicine.duration}
                        onChange={(event) =>
                          handleMedicineChange(index, 'duration', event.target.value)
                        }
                        required
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div className="mb-4 border-top pt-4">
                <label className="form-label small text-muted fw-semibold text-uppercase">Notes (Optional)</label>
                <textarea
                  className="form-control rounded-0"
                  rows={3}
                  placeholder="e.g. Take after food"
                  value={notes}
                  onChange={(event) => setNotes(event.target.value)}
                />
              </div>

              <button className="btn btn-dark w-100 rounded-0 py-2" disabled={loading}>
                {loading ? 'Saving...' : 'Save Prescription'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}

