import React, { useState } from 'react';
import './ConfirmationForm.css';

function ConfirmationForm({ doctor, date, time, onComplete, onBack }) {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    reason: '',
    agreeTerms: false
  });

  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Full name is required';
    }
    
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }
    
    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!/^\d{10}$/.test(formData.phone.replace(/\D/g, ''))) {
      newErrors.phone = 'Phone number must be 10 digits';
    }
    
    if (!formData.reason.trim()) {
      newErrors.reason = 'Please specify the reason for visit';
    }
    
    if (!formData.agreeTerms) {
      newErrors.agreeTerms = 'You must agree to the terms and conditions';
    }
    
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = validateForm();
    
    if (Object.keys(newErrors).length === 0) {
      setSubmitting(true);
      
      // Simulate API call
      setTimeout(() => {
        const appointmentDetails = {
          ...formData,
          doctor,
          date,
          time,
          appointmentId: `APT-${Date.now()}-${Math.random().toString(36).substr(2, 9).toUpperCase()}`,
          bookedAt: new Date().toISOString()
        };
        
        setSubmitting(false);
        onComplete(appointmentDetails);
      }, 1500);
    } else {
      setErrors(newErrors);
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      weekday: 'long',
      month: 'long',
      day: 'numeric',
      year: 'numeric'
    });
  };

  return (
    <div className="confirmation-form">
      <div className="appointment-details-card">
        <h3>Appointment Details</h3>
        <div className="details-grid">
          <div className="detail-item">
            <span className="detail-label">Doctor:</span>
            <span className="detail-value">{doctor.name}</span>
          </div>
          <div className="detail-item">
            <span className="detail-label">Specialty:</span>
            <span className="detail-value">{doctor.specialty}</span>
          </div>
          <div className="detail-item">
            <span className="detail-label">Date:</span>
            <span className="detail-value">{formatDate(date)}</span>
          </div>
          <div className="detail-item">
            <span className="detail-label">Time:</span>
            <span className="detail-value">{time}</span>
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="booking-form">
        <h3>Patient Information</h3>
        <p className="form-description">Please fill in your details to confirm the booking</p>
        
        <div className="form-group">
          <label htmlFor="fullName">
            Full Name *
            {errors.fullName && <span className="error-message"> - {errors.fullName}</span>}
          </label>
          <input
            type="text"
            id="fullName"
            name="fullName"
            value={formData.fullName}
            onChange={handleChange}
            className={errors.fullName ? 'error' : ''}
            placeholder="Enter your full name"
          />
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="email">
              Email Address *
              {errors.email && <span className="error-message"> - {errors.email}</span>}
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className={errors.email ? 'error' : ''}
              placeholder="Enter your email"
            />
          </div>

          <div className="form-group">
            <label htmlFor="phone">
              Phone Number *
              {errors.phone && <span className="error-message"> - {errors.phone}</span>}
            </label>
            <input
              type="tel"
              id="phone"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              className={errors.phone ? 'error' : ''}
              placeholder="Enter your phone number"
            />
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="reason">
            Reason for Visit *
            {errors.reason && <span className="error-message"> - {errors.reason}</span>}
          </label>
          <textarea
            id="reason"
            name="reason"
            value={formData.reason}
            onChange={handleChange}
            className={errors.reason ? 'error' : ''}
            placeholder="Briefly describe the reason for your appointment"
            rows="3"
          />
        </div>

        <div className="form-group checkbox-group">
          <input
            type="checkbox"
            id="agreeTerms"
            name="agreeTerms"
            checked={formData.agreeTerms}
            onChange={handleChange}
            className={errors.agreeTerms ? 'error' : ''}
          />
          <label htmlFor="agreeTerms">
            I agree to the terms and conditions, cancellation policy, and privacy policy
            {errors.agreeTerms && <span className="error-message"> - {errors.agreeTerms}</span>}
          </label>
        </div>

        <div className="navigation-buttons">
          <button type="button" className="button button-secondary" onClick={onBack}>
            ← Back to Time Slots
          </button>
          <button 
            type="submit" 
            className="button button-primary"
            disabled={submitting}
          >
            {submitting ? (
              <>
                <span className="loading-spinner-small"></span>
                Processing...
              </>
            ) : (
              'Confirm Booking'
            )}
          </button>
        </div>
      </form>
    </div>
  );
}

export default ConfirmationForm;