import { useState, useEffect } from 'react'
import axios from 'axios'

const BASE_URL = import.meta.env.VITE_API_URL

export default function AdminHome() {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    role: 'doctor',
  })

  const authHeaders = () => {
    const token = localStorage.getItem('auth_token')
    return token ? { Authorization: `Bearer ${token}` } : {}
  }

  useEffect(() => {
    handleFetchUsers()
  }, [])

  const handleFetchUsers = async () => {
    setError('')
    setLoading(true)
    try {
      const response = await axios.get(`${BASE_URL}/admin/users`, {
        headers: authHeaders(),
      })
      setUsers(response.data?.users || response.data || [])
    } catch (err) {
      setError(err?.response?.data?.message || err?.message || 'Failed to fetch users')
    } finally {
      setLoading(false)
    }
  }

  const handleCreateUser = async (event) => {
    event.preventDefault()
    setError('')
    setLoading(true)
    try {
      const payload = { ...form }
      await axios.post(`${BASE_URL}/admin/users`, payload, {
        headers: authHeaders(),
      })
      
      handleFetchUsers()
      setForm({ name: '', email: '', password: '', role: 'doctor' })
    } catch (err) {
      setError(err?.response?.data?.message || 'Failed to create user')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-vh-100 bg-white">
      <div className="container py-5">
        <div className="mb-5 border-bottom pb-3">
          <h1 className="h4 fw-bold text-dark mb-1">Admin Dashboard</h1>
          <p className="text-muted small">Manage system users and access roles</p>
        </div>

        {error && (
          <div className="alert alert-danger rounded-0 border-0 bg-danger bg-opacity-10 text-danger mb-4" role="alert">
            {error}
          </div>
        )}

        <div className="row g-5">
          <div className="col-12 col-lg-4">
            <div className="card border">
              <div className="card-body p-4">
                <h2 className="h6 fw-bold mb-4">Create New User</h2>
                <form onSubmit={handleCreateUser}>
                  <div className="mb-3">
                    <label className="form-label small text-muted">Full Name</label>
                    <input
                      className="form-control"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      required
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label small text-muted">Email Address</label>
                    <input
                      type="email"
                      className="form-control"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      required
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label small text-muted">Password</label>
                    <input
                      type="password"
                      className="form-control"
                      value={form.password}
                      onChange={(e) => setForm({ ...form, password: e.target.value })}
                      required
                    />
                  </div>
                  <div className="mb-4">
                    <label className="form-label small text-muted">Assign Role</label>
                    <select
                      className="form-select"
                      value={form.role}
                      onChange={(e) => setForm({ ...form, role: e.target.value })}
                    >
                      <option value="doctor">Doctor</option>
                      <option value="receptionist">Receptionist</option>
                      <option value="patient">Patient</option>
                    </select>
                  </div>
                  <button className="btn btn-primary w-100" disabled={loading}>
                    {loading ? 'Processing...' : 'Add User'}
                  </button>
                </form>
              </div>
            </div>
          </div>

          <div className="col-12 col-lg-8">
            <div className="card border">
              <div className="card-header bg-transparent py-3 border-bottom d-flex justify-content-between align-items-center">
                <h2 className="h6 fw-bold mb-0">Registered Users</h2>
                {loading && <div className="spinner-border spinner-border-sm text-dark" role="status"></div>}
              </div>
              <div className="card-body p-0">
                <div className="table-responsive">
                  <table className="table table-hover mb-0">
                    <thead>
                      <tr>
                        <th className="ps-4 border-0">Name</th>
                        <th className="border-0">Email</th>
                        <th className="border-0">Role</th>
                        <th className="text-end pe-4 border-0">Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {users.length > 0 ? (
                        users.map((user, index) => (
                          <tr key={user.id || user._id || index}>
                            <td className="ps-4 fw-medium text-dark">{user.name || user.fullName || '-'}</td>
                            <td className="text-muted small">{user.email || '-'}</td>
                            <td>
                              <span className="badge border text-dark bg-transparent text-capitalize">
                                {user.role || '-'}
                              </span>
                            </td>
                            <td className="text-end pe-4">
                              <span className="small text-success">Active</span>
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan="4" className="text-center py-5 text-muted small">
                            {loading ? 'Loading users...' : 'No users found.'}
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}