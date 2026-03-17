import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'

const BASE_URL = import.meta.env.VITE_API_URL
const LOGIN_URL = `${BASE_URL}/auth/login`

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')
    setLoading(true)

    try {
      const res = await axios.post(LOGIN_URL, { email, password })
      const token = res?.data?.token || res?.data?.accessToken
      const role = res?.data?.user?.role || res?.data?.role

      if (token) {
        localStorage.setItem('token', token)
        localStorage.setItem('auth_token', token)
      }

      if (role) {
        localStorage.setItem('role', role)
        const routes = {
          admin: '/adminhome',
          doctor: '/doctorhome',
          patient: '/patienthome',
          receptionist: '/receptionisthome'
        }
        navigate(routes[role] || '/login')
      }
    } catch (err) {
      setError('Invalid credentials. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-vh-100 d-flex align-items-center justify-content-center bg-white">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-md-6 col-lg-4">
            <div className="card border rounded-0">
              <div className="card-body p-4 p-md-5">
                <div className="text-center mb-5 border-bottom pb-4">
                  <h2 className="h4 fw-bold text-dark mb-1">Clinic System Login</h2>
                  <p className="text-muted small mb-0">Enter your credentials to continue</p>
                </div>

                <form onSubmit={handleSubmit}>
                  <div className="mb-4">
                    <label className="form-label fw-medium small text-dark">Email Address</label>
                    <input
                      type="email"
                      className="form-control rounded-0"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                  </div>

                  <div className="mb-4">
                    <label className="form-label fw-medium small text-dark">Password</label>
                    <input
                      type="password"
                      className="form-control rounded-0"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                    />
                  </div>

                  {error && (
                    <div className="alert alert-danger py-2 small rounded-0 border-0 bg-danger bg-opacity-10 text-danger text-center" role="alert">
                      {error}
                    </div>
                  )}

                  <button
                    type="submit"
                    className="btn btn-dark w-100 py-2 mt-2 rounded-0"
                    disabled={loading}
                  >
                    {loading ? (
                      <span className="spinner-border spinner-border-sm me-2"></span>
                    ) : 'Sign In'}
                  </button>
                </form>
              </div>
            </div>

            <p className="text-center text-muted mt-4 small">
              Secure Access
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}