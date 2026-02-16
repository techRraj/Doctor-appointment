import React, { useState, useEffect } from 'react';
import './TimeSlotSelection.css';

function TimeSlotSelection({ doctor, selectedDate, onTimeSelect, onBack }) {
  const [selectedTime, setSelectedTime] = useState(null);
  const [availableSlots, setAvailableSlots] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate API call
    setLoading(true);
    setTimeout(() => {
      const slots = doctor.availableSlots[selectedDate] || [];
      setAvailableSlots(slots);
      setLoading(false);
    }, 500);
  }, [doctor, selectedDate]);

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      weekday: 'long',
      month: 'long',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const handleNext = () => {
    if (selectedTime) {
      onTimeSelect(selectedTime);
    }
  };

  if (loading) {
    return (
      <div className="time-selection">
        <div className="loading-container">
          <div className="loading-spinner"></div>
          <p>Loading available time slots...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="time-selection">
      <div className="appointment-summary">
        <h3>Appointment Summary</h3>
        <div className="summary-details">
          <div className="summary-item">
            <span className="summary-label">Doctor:</span>
            <span className="summary-value">{doctor.name}</span>
          </div>
          <div className="summary-item">
            <span className="summary-label">Specialty:</span>
            <span className="summary-value">{doctor.specialty}</span>
          </div>
          <div className="summary-item">
            <span className="summary-label">Date:</span>
            <span className="summary-value">{formatDate(selectedDate)}</span>
          </div>
        </div>
      </div>

      <div className="slots-container">
        <h3>Available Time Slots</h3>
        <p className="slots-description">Select a time for your appointment</p>
        
        {availableSlots.length > 0 ? (
          <div className="slots-grid">
            {availableSlots.map(slot => (
              <button
                key={slot}
                className={`time-slot ${selectedTime === slot ? 'selected' : ''}`}
                onClick={() => setSelectedTime(slot)}
              >
                {slot}
              </button>
            ))}
          </div>
        ) : (
          <div className="no-slots">
            <p>No available time slots for this date.</p>
            <p>Please select a different date.</p>
          </div>
        )}
      </div>

      <div className="navigation-buttons">
        <button className="button button-secondary" onClick={onBack}>
          ← Back to Dates
        </button>
        <button
          className="button button-primary"
          onClick={handleNext}
          disabled={!selectedTime}
        >
          Next: Confirm Details →
        </button>
      </div>
    </div>
  );
}

export default TimeSlotSelection;