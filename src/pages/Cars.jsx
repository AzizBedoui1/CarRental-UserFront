import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom'; 
import API from '../api/axios';
import { Fuel, Gauge, Car as CarIcon } from 'lucide-react';

import '../styles/pages/car.css';

const Cars = () => {
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  const navigate = useNavigate(); 
  const baseURL = 'http://localhost:5000';

  useEffect(() => {
    const fetchCars = async () => {
      try {
        const { data } = await API.get('/cars'); 
        setCars(data);
        setLoading(false);
      } catch (err) {
        setError("Failed to load cars. Please try again later.");
        setLoading(false);
      }
    };

    fetchCars();
  }, []);

  if (loading) return <div className="loader">Loading our fleet...</div>;
  if (error) return <div className="error-message">{error}</div>;

  return (
    <div className="cars-page">
      <header className="cars-header">
        <h1>Our Premium Fleet</h1>
        <p>Explore our selection of top-quality vehicles for any occasion.</p>
      </header>

      <div className="cars-grid">
        {cars.map((car) => (
          <div key={car._id} className="car-card">
            <div className="car-image-container">
              <img 
                src={car.imageUrl ? `${baseURL}${car.imageUrl}` : 'https://via.placeholder.com/400x250?text=No+Image'} 
                alt={`${car.brand} ${car.model}`} 
              />
              <span className={`status-badge ${car.available ? 'available' : 'booked'}`}>
                {car.available ? 'Available' : 'Booked'}
              </span>
            </div>

            <div className="car-details">
              <div className="car-title">
                <h3>{car.brand} {car.model}</h3>
                <span className="car-year">{car.plate}</span>
              </div>

              <div className="car-specs">
                <div className="spec-item">
                  <Fuel size={16} />
                  <span>{car.fuelType}</span>
                </div>
                <div className="spec-item">
                  <Gauge size={16} />
                  <span>{car.transmission}</span>
                </div>
                <div className="spec-item">
                  <CarIcon size={16} />
                  {/* Assuming categories is an array, we show the first one or a default */}
                  <span>{car.categories?.[0]?.name || 'Standard'}</span>
                </div>
              </div>

              <div className="car-pricing">
                <div className="price">
                  <span className="amount">{car.pricePerday} DT</span>
                  <span className="period">/ day</span>
                </div>
                <button 
                  className="book-btn" 
                  onClick={() => navigate(`/cars/${car._id}`)}
                >
                  View Details
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Cars;