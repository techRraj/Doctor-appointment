import React, { useState, useEffect } from 'react';
import './DateSelection.css';

function DateSelection({ doctor, onDateSelect, onBack }) {
  const [selectedDate, setSelectedDate] = useState(null);
  const [availableDates, setAvailableDates] = useState([]);

  useEffect(() => {
    // Extract available dates from doctor's schedule
    const dates = Object.keys(doctor.availableSlots).sort();
    setAvailableDates(dates);
  }, [doctor]);

  // const formatDate = (dateString) => {
  //   const date = new Date(dateString);
  //   return date.toLocaleDateString('en-US', {
  //     weekday: 'short',
  //     month: 'short',
  //     day: 'numeric',
  //     year: 'numeric'
  //   });
  // };

  const handleNext = () => {
    if (selectedDate) {
      onDateSelect(selectedDate);
    }
  };

  return (
    <div className="date-selection">
      <div className="selected-doctor-info">
        <h3>Selected Doctor: {doctor.name}</h3>
        <p>{doctor.specialty} • Rating: {doctor.rating} ★</p>
      </div>

      <div className="dates-container">
        <h3>Available Dates</h3>
        <p className="dates-description">Select a date for your appointment</p>
        
        <div className="dates-grid">
          {availableDates.map(date => (
            <button
              key={date}
              className={`date-card ${selectedDate === date ? 'selected' : ''}`}
              onClick={() => setSelectedDate(date)}
            >
              <div className="date-day">
                {new Date(date).toLocaleDateString('en-US', { weekday: 'short' })}
              </div>
              <div className="date-number">
                {new Date(date).getDate()}
              </div>
              <div className="date-month">
                {new Date(date).toLocaleDateString('en-US', { month: 'short' })}
              </div>
            </button>
          ))}
        </div>

        {availableDates.length === 0 && (
          <div className="no-dates">
            <p>No available dates for this doctor</p>
          </div>
        )}
      </div>

      <div className="navigation-buttons">
        <button className="button button-secondary" onClick={onBack}>
          ← Back to Doctors
        </button>
        <button
          className="button button-primary"
          onClick={handleNext}
          disabled={!selectedDate}
        >
          Next: Select Time →
        </button>
      </div>
    </div>
  );
}

export default DateSelection;