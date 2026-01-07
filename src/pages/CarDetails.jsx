import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Fuel, Gauge, Car as CarIcon, ArrowLeft, Calendar, Shield, X } from 'lucide-react'; // Added X for close
import API from '../api/axios';
import BookingForm from '../components/BookingForm'; // We will create this next

import '../styles/pages/carDetails.css';

const CarDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [car, setCar] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showBooking, setShowBooking] = useState(false); // Modal state

  const baseURL = 'http://localhost:5000';

  useEffect(() => {
    const fetchCar = async () => {
      try {
        const { data } = await API.get(`/cars/${id}`);
        setCar(data);
        setLoading(false);
      } catch (err) {
        console.error("Error fetching car details", err);
        setLoading(false);
      }
    };
    fetchCar();
  }, [id]);

  if (loading) return <div className="loader">Loading car details...</div>;
  if (!car) return <div className="error">Car not found.</div>;

  return (
    <div className="car-details-page">
      <button className="back-btn" onClick={() => navigate(-1)}>
        <ArrowLeft size={20} /> Back to Fleet
      </button>

      <div className="details-container">
        {/* Left Side: Image */}
        <div className="details-image">
          <img 
            src={car.imageUrl ? `${baseURL}${car.imageUrl}` : 'https://via.placeholder.com/800x500'} 
            alt={car.brand} 
          />
        </div>

        {/* Right Side: Info */}
        <div className="details-content">
          <div className="details-header">
            <span className="category-tag">
              {car.categories?.map(cat => cat.name).join(', ') || 'Standard'}
            </span>
            <h1>{car.brand} {car.model}</h1>
            <p className="plate-info">Registration: <strong>{car.plate}</strong></p>
          </div>

          <div className="details-price-card">
            <div className="price-big">
              <span className="amount">{car.pricePerday} DT</span>
              <span className="label">per day</span>
            </div>
            {/* BUTTON NOW TOGGLES THE MODAL */}
            <button 
              className="main-book-btn"
              disabled={!car.available}
              onClick={() => setShowBooking(true)} 
            >
              {car.available ? 'Proceed to Booking' : 'Currently Unavailable'}
            </button>
          </div>

          <div className="details-specs-grid">
            <div className="spec-box">
              <Fuel size={24} />
              <span>Fuel Type</span>
              <strong>{car.fuelType || 'Diesel'}</strong>
            </div>
            <div className="spec-box">
              <Gauge size={24} />
              <span>Transmission</span>
              <strong>{car.transmission || 'Manual'}</strong>
            </div>
            <div className="spec-box">
              <Shield size={24} />
              <span>Insurance</span>
              <strong>Included</strong>
            </div>
          </div>

          <div className="details-description">
            <h3>Description</h3>
            <p>{car.description}</p>
          </div>
        </div>
      </div>

      {/* POPUP MODAL OVERLAY */}
      {showBooking && (
        <div className="modal-overlay">
          <div className="modal-content">
            <button className="close-modal" onClick={() => setShowBooking(false)}>
              <X size={24} />
            </button>
            <BookingForm car={car} onClose={() => setShowBooking(false)} />
          </div>
        </div>
      )}
    </div>
  );
};

export default CarDetails;