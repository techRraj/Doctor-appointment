import React from 'react';
import './DoctorCard.css';

function DoctorCard({ doctor, onSelect, isSelected }) {
  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;

    for (let i = 0; i < fullStars; i++) {
      stars.push(<span key={i} className="star full">★</span>);
    }

    if (hasHalfStar) {
      stars.push(<span key="half" className="star half">★</span>);
    }

    const emptyStars = 5 - stars.length;
    for (let i = 0; i < emptyStars; i++) {
      stars.push(<span key={`empty-${i}`} className="star empty">★</span>);
    }

    return stars;
  };

  return (
    <div className={`doctor-card ${isSelected ? 'selected' : ''}`}>
      <div className="doctor-info">
        <div className="doctor-avatar">
          {doctor.name.charAt(0)}
        </div>
        <div className="doctor-details">
          <h3 className="doctor-name">{doctor.name}</h3>
          <p className="doctor-specialty">{doctor.specialty}</p>
          <div className="doctor-rating">
            {renderStars(doctor.rating)}
            <span className="rating-number">{doctor.rating}</span>
          </div>
        </div>
      </div>
      <div className="doctor-actions">
        <button
          className={`button ${isSelected ? 'button-secondary' : 'button-primary'}`}
          onClick={() => onSelect(doctor)}
        >
          {isSelected ? '✓ Selected' : 'Select Doctor'}
        </button>
      </div>
    </div>
  );
}

export default DoctorCard;