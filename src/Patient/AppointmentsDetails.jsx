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

export default function AppointmentsDetails({ appointment, onBack }) {
  if (!appointment) return null

  const dateValue = appointment.appointmentDate || appointment.date
  const timeValue = appointment.timeSlot || appointment.time || '-'
  const tokenValue =
    appointment.queueEntry?.tokenNumber ||
    appointment.token ||
    appointment.tokenNumber ||
    '-'
  const statusValue =
    appointment.queueEntry?.status || appointment.status || 'waiting'

  return (
    <div className="row g-4">
      <div className="col-12">
        <button className="btn btn-outline-dark btn-sm mb-3 rounded-0 px-3" onClick={onBack}>
          &larr; Back to appointments
        </button>
      </div>
      <div className="col-12">
        <div className="card border rounded-0 mb-4">
          <div className="card-header bg-light border-bottom py-3">
             <h2 className="h6 fw-bold mb-0">Appointment Information</h2>
          </div>
          <div className="card-body p-4">
            <div className="row g-3">
              <div className="col-12 col-md-6">
                <p className="mb-1 text-muted small text-uppercase fw-semibold">Date & Time</p>
                <p className="mb-0 fw-medium">{formatDate(dateValue)} &bull; {timeValue}</p>
              </div>
              <div className="col-12 col-md-6">
                 <p className="mb-1 text-muted small text-uppercase fw-semibold">Token & Status</p>
                 <p className="mb-0">
                    <span className="fw-medium me-3">Token: {tokenValue}</span>
                    <span className="badge border text-dark bg-transparent text-uppercase small">
                      {statusValue}
                    </span>
                 </p>
              </div>
            </div>
          </div>
        </div>
        
        <div className="card border rounded-0 mb-4">
          <div className="card-header bg-light border-bottom py-3">
             <h2 className="h6 fw-bold mb-0">Prescription Details</h2>
          </div>
          <div className="card-body p-4">
            <p className="text-muted small mb-0">
              No prescription added for this appointment yet.
            </p>
          </div>
        </div>
        
        <div className="card border rounded-0">
          <div className="card-header bg-light border-bottom py-3">
             <h2 className="h6 fw-bold mb-0">Medical Report</h2>
          </div>
          <div className="card-body p-4">
            <p className="text-muted small mb-0">
              No report added for this appointment yet.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

