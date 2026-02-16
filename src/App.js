import React, { useState } from 'react';
import './App.css';
import DoctorCard from './components/DoctorCard';
import DateSelection from './components/DateSelection';
import TimeSlotSelection from './components/TimeSlotSelection';
import ConfirmationForm from './components/ConfirmationForm';
import SuccessScreen from './components/SuccessScreen';
import ProgressIndicator from './components/ProgressIndicator';

function App() {
  const [currentStep, setCurrentStep] = useState(1);
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedTime, setSelectedTime] = useState(null);
  const [appointmentDetails, setAppointmentDetails] = useState(null);

  const doctors = [
    {
      id: 1,
      name: "Dr. Sarah Johnson",
      specialty: "Cardiologist",
      rating: 4.8,
      availableSlots: {
        "2024-03-15": ["09:00", "10:30", "14:00"],
        "2024-03-16": ["09:00", "11:00"],
        "2024-03-18": ["10:00", "14:30", "15:00"],
        "2024-03-19": ["09:30", "11:30", "16:00"],
        "2024-03-20": ["10:00", "13:00", "15:30"]
      }
    },
    {
      id: 2,
      name: "Dr. Michael Chen",
      specialty: "Dermatologist",
      rating: 4.6,
      availableSlots: {
        "2024-03-16": ["09:00", "11:30", "14:00"],
        "2024-03-17": ["10:00", "13:00", "15:00"],
        "2024-03-19": ["09:00", "12:00", "14:30"]
      }
    },
    {
      id: 3,
      name: "Dr. Emily Williams",
      specialty: "Pediatrician",
      rating: 4.9,
      availableSlots: {
        "2024-03-15": ["08:30", "11:00", "15:00"],
        "2024-03-18": ["09:00", "13:30", "16:00"],
        "2024-03-20": ["10:30", "14:00"]
      }
    }
  ];

  const handleDoctorSelect = (doctor) => {
    setSelectedDoctor(doctor);
    setCurrentStep(2);
  };

  const handleDateSelect = (date) => {
    setSelectedDate(date);
    setCurrentStep(3);
  };

  const handleTimeSelect = (time) => {
    setSelectedTime(time);
    setCurrentStep(4);
  };

  const handleBookingComplete = (details) => {
    setAppointmentDetails(details);
    setCurrentStep(5);
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleReset = () => {
    setSelectedDoctor(null);
    setSelectedDate(null);
    setSelectedTime(null);
    setAppointmentDetails(null);
    setCurrentStep(1);
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>Doctor Appointment Booking</h1>
        <p className="subtitle">Book your medical appointment in 4 easy steps</p>
      </header>

      <main className="app-main">
        <ProgressIndicator currentStep={currentStep} />
        
        <div className="step-container">
          {currentStep === 1 && (
            <div className="step">
              <h2>Step 1: Select a Doctor</h2>
              <p className="step-description">Choose from our specialist doctors</p>
              <div className="doctors-grid">
                {doctors.map(doctor => (
                  <DoctorCard
                    key={doctor.id}
                    doctor={doctor}
                    onSelect={handleDoctorSelect}
                    isSelected={selectedDoctor?.id === doctor.id}
                  />
                ))}
              </div>
            </div>
          )}

          {currentStep === 2 && selectedDoctor && (
            <div className="step">
              <h2>Step 2: Select Date</h2>
              <p className="step-description">Choose an available date for your appointment</p>
              <DateSelection
                doctor={selectedDoctor}
                onDateSelect={handleDateSelect}
                onBack={handleBack}
              />
            </div>
          )}

          {currentStep === 3 && selectedDoctor && selectedDate && (
            <div className="step">
              <h2>Step 3: Select Time Slot</h2>
              <p className="step-description">Choose a suitable time for your appointment</p>
              <TimeSlotSelection
                doctor={selectedDoctor}
                selectedDate={selectedDate}
                onTimeSelect={handleTimeSelect}
                onBack={handleBack}
              />
            </div>
          )}

          {currentStep === 4 && selectedDoctor && selectedDate && selectedTime && (
            <div className="step">
              <h2>Step 4: Confirm Appointment</h2>
              <p className="step-description">Fill in your details to confirm the booking</p>
              <ConfirmationForm
                doctor={selectedDoctor}
                date={selectedDate}
                time={selectedTime}
                onComplete={handleBookingComplete}
                onBack={handleBack}
              />
            </div>
          )}

          {currentStep === 5 && appointmentDetails && (
            <div className="step">
              <SuccessScreen
                appointmentDetails={appointmentDetails}
                onReset={handleReset}
              />
            </div>
          )}
        </div>
      </main>

      <footer className="app-footer">
        <p>© 2024 Doctor Appointment System. All rights reserved.</p>
        <p>Assignment for Paymaster Solution Limited</p>
      </footer>
    </div>
  );
}

export default App;