import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import { useEffect, useState } from 'react'

export default function Navbar() {
  const navigate = useNavigate()
  const location = useLocation()
  const [role, setRole] = useState(null)
  const [isLoggedIn, setIsLoggedIn] = useState(false)

  useEffect(() => {
    const userRole = localStorage.getItem('role')
    const token = localStorage.getItem('auth_token')

    if (userRole && token) {
      setRole(userRole)
      setIsLoggedIn(true)
    } else {
      setRole(null)
      setIsLoggedIn(false)
    }
  }, [location.pathname])

  const handleLogout = () => {
    localStorage.removeItem('auth_token')
    localStorage.removeItem('role')
    localStorage.removeItem('token')
    setRole(null)
    setIsLoggedIn(false)
    navigate('/login')
  }

  return (
    <nav className="navbar navbar-expand-lg border-bottom sticky-top bg-white">
      <div className="container">
        <Link className="navbar-brand fw-bold text-dark" to="/login" style={{ fontSize: '1rem' }}>
          Clinic System
        </Link>
        <button
          className="navbar-toggler border-0"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#mainNavbar"
        >
          <span className="navbar-toggler-icon" />
        </button>

        <div className="collapse navbar-collapse" id="mainNavbar">
          <ul className="navbar-nav ms-auto mb-2 mb-lg-0 align-items-lg-center">
            {isLoggedIn && (
              <>
                {role === 'admin' && (
                  <li className="nav-item">
                    <NavLink className="nav-link small text-muted px-3" to="/adminhome">
                      Admin Dashboard
                    </NavLink>
                  </li>
                )}

                {role === 'doctor' && (
                  <>
                    <li className="nav-item">
                      <NavLink className="nav-link small text-muted px-3" to="/doctorhome">
                        Today's Queue
                      </NavLink>
                    </li>
                    <li className="nav-item">
                      <NavLink className="nav-link small text-muted px-3" to="/doctor/prescription">
                        Prescriptions
                      </NavLink>
                    </li>
                    <li className="nav-item">
                      <NavLink className="nav-link small text-muted px-3" to="/doctor/report">
                        Reports
                      </NavLink>
                    </li>
                  </>
                )}

                {role === 'patient' && (
                  <>
                    <li className="nav-item">
                      <NavLink className="nav-link small text-muted px-3" to="/patienthome">
                        Dashboard
                      </NavLink>
                    </li>
                    <li className="nav-item">
                      <NavLink className="nav-link small text-muted px-3" to="/patient/book">
                        Book Appointment
                      </NavLink>
                    </li>
                    <li className="nav-item">
                      <NavLink className="nav-link small text-muted px-3" to="/patient/appointments">
                        Appointments
                      </NavLink>
                    </li>
                    <li className="nav-item">
                      <NavLink className="nav-link small text-muted px-3" to="/patient/prescriptions">
                        Prescriptions
                      </NavLink>
                    </li>
                    <li className="nav-item">
                      <NavLink className="nav-link small text-muted px-3" to="/patient/reports">
                        Reports
                      </NavLink>
                    </li>
                  </>
                )}

                {role === 'receptionist' && (
                  <li className="nav-item">
                    <NavLink className="nav-link small text-muted px-3" to="/receptionisthome">
                      Receptionist Dashboard
                    </NavLink>
                  </li>
                )}

                <li className="nav-item ms-lg-3">
                  <button
                    className="btn btn-outline-dark btn-sm rounded-0 px-3"
                    onClick={handleLogout}
                    type="button"
                  >
                    Logout
                  </button>
                </li>
              </>
            )}
          </ul>
        </div>
      </div>
    </nav>
  )
}

