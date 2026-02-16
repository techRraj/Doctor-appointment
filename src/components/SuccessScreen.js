import React from 'react';
import './SuccessScreen.css';

function SuccessScreen({ appointmentDetails, onReset }) {
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      weekday: 'long',
      month: 'long',
      day: 'numeric',
      year: 'numeric'
    });
  };

  return (
    <div className="success-screen">
      <div className="success-icon">
        <svg viewBox="0 0 24 24" width="80" height="80">
          <circle cx="12" cy="12" r="10" fill="#10b981" />
          <path d="M9 12l2 2 4-4" stroke="white" strokeWidth="2" fill="none" />
        </svg>
      </div>
      
      <h2>Appointment Confirmed!</h2>
      <p className="success-message">
        Your appointment has been successfully booked. You will receive a confirmation email shortly.
      </p>

      <div className="appointment-summary-card">
        <h3>Appointment Details</h3>
        
        <div className="summary-content">
          <div className="summary-section">
            <h4>Appointment ID</h4>
            <p className="appointment-id">{appointmentDetails.appointmentId}</p>
          </div>
          
          <div className="summary-grid">
            <div className="summary-item">
              <span className="summary-label">Patient Name</span>
              <span className="summary-value">{appointmentDetails.fullName}</span>
            </div>
            
            <div className="summary-item">
              <span className="summary-label">Doctor</span>
              <span className="summary-value">{appointmentDetails.doctor.name}</span>
            </div>
            
            <div className="summary-item">
              <span className="summary-label">Specialty</span>
              <span className="summary-value">{appointmentDetails.doctor.specialty}</span>
            </div>
            
            <div className="summary-item">
              <span className="summary-label">Date</span>
              <span className="summary-value">{formatDate(appointmentDetails.date)}</span>
            </div>
            
            <div className="summary-item">
              <span className="summary-label">Time</span>
              <span className="summary-value">{appointmentDetails.time}</span>
            </div>
            
            <div className="summary-item">
              <span className="summary-label">Email</span>
              <span className="summary-value">{appointmentDetails.email}</span>
            </div>
          </div>
          
          <div className="summary-section">
            <h4>Reason for Visit</h4>
            <p className="reason-text">{appointmentDetails.reason}</p>
          </div>
          
          <div className="summary-section">
            <h4>Important Notes</h4>
            <ul className="notes-list">
              <li>Please arrive 15 minutes before your scheduled appointment time</li>
              <li>Bring your ID and insurance card (if applicable)</li>
              <li>Cancellations must be made at least 24 hours in advance</li>
              <li>Contact the clinic if you have any questions</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="action-buttons">
        <button className="button button-primary" onClick={() => window.print()}>
          Print Confirmation
        </button>
        <button className="button button-secondary" onClick={onReset}>
          Book Another Appointment
        </button>
      </div>
    </div>
  );
}

export default SuccessScreen;