import React, { useState, useEffect } from 'react';
import { Calendar, CreditCard, AlertCircle } from 'lucide-react';
import API from '../api/axios';

import '../styles/components/bookingForm.css';

const BookingForm = ({ car, onClose }) => {
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [totalPrice, setTotalPrice] = useState(0);
  const [error, setError] = useState('');

  useEffect(() => {
    if (startDate && endDate) {
      const start = new Date(startDate);
      const end = new Date(endDate);
      const days = Math.ceil((end - start) / (1000 * 60 * 60 * 24));

      if (days > 0) {
        setTotalPrice(days * car.pricePerday);
        setError('');
      } else {
        setTotalPrice(0);
        setError('End date must be after start date');
      }
    }
  }, [startDate, endDate, car.pricePerday]);

  const handleBooking = async (e) => {
    e.preventDefault();
    try {
      await API.post('/reservations', { car: car._id, startDate, endDate, price : totalPrice });
      alert('Booking Successful!');
      onClose();
    } catch (err) {
      setError(err.response?.data?.message || 'Booking failed');
    }
  };

  return (
    <form className="booking-form-popup" onSubmit={handleBooking}>
      <h2 style={{ marginBottom: '20px' }}>Reserve vehicle</h2>
      
      {error && <div className="error-msg"><AlertCircle size={16}/> {error}</div>}

      <div className="input-group">
        <label>Pick-up Date</label>
        <input type="date" min={new Date().toISOString().split('T')[0]} onChange={(e) => setStartDate(e.target.value)} required />
      </div>

      <div className="input-group">
        <label>Return Date</label>
        <input type="date" min={startDate} onChange={(e) => setEndDate(e.target.value)} required />
      </div>

      <div className="total-display">
        <span>Total for {totalPrice / car.pricePerday || 0} days:</span>
        <strong style={{ color: '#5937E0', fontSize: '1.5rem' }}> {totalPrice} DT</strong>
      </div>

      <button type="submit" className="confirm-btn" disabled={totalPrice <= 0}>
        <CreditCard size={18} /> Confirm Booking
      </button>
    </form>
  );
};

export default BookingForm;