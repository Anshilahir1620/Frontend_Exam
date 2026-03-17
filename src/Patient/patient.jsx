import { Link } from 'react-router-dom'

export default function PatientHome() {
  const actions = [
    {
      title: "Book Appointment",
      desc: "Choose a preferred doctor and time slot.",
      link: "/patient/book"
    },
    {
      title: "My Appointments",
      desc: "View, reschedule, or cancel your visits.",
      link: "/patient/appointments"
    },
    {
      title: "My Prescriptions",
      desc: "Access your medication history and notes.",
      link: "/patient/prescriptions"
    },
    {
      title: "My Reports",
      desc: "Download or view your latest lab results.",
      link: "/patient/reports"
    }
  ];

  return (
    <div className="min-vh-100 bg-white">
      <div className="container py-5">
        <div className="mb-5 border-bottom pb-3">
          <h1 className="h4 fw-bold text-dark mb-1">Patient Dashboard</h1>
          <p className="text-muted small">Manage your health records and appointments</p>
        </div>

        <div className="row g-4">
          {actions.map((item, index) => (
            <div key={index} className="col-12 col-md-6 col-lg-3">
              <div className="card h-100 border rounded-0">
                <div className="card-body p-4 d-flex flex-column">
                  <h2 className="h6 fw-bold text-dark mb-2">{item.title}</h2>
                  <p className="text-muted small flex-grow-1 mb-4">
                    {item.desc}
                  </p>
                  
                  <Link 
                    className="btn btn-outline-dark btn-sm rounded-0 fw-medium w-100" 
                    to={item.link}
                  >
                    Manage
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}