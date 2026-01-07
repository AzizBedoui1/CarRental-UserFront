import React, { useState, useEffect } from 'react';
import { Clock, CheckCircle, XCircle, CreditCard, Calendar, Car } from 'lucide-react';
import API from '../../api/axios';

import '../../styles/pages/profile/MyReservations.css';

const MyReservations = () => {
  const [reservations, setReservations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/immutability
    fetchReservations();
  }, []);

  const fetchReservations = async () => {
    try {
      const { data } = await API.get('/reservations/my-reservations');
      setReservations(data);
      setLoading(false);
    } catch (err) {
      setError("Could not load your reservations.");
      setLoading(false);
    }
  };

  const handlePayment = (resId) => {
    // eslint-disable-next-line react-hooks/immutability
    window.location.href = `/payment/${resId}`;
  };

  if (loading) return <div className="loader">Loading your requests...</div>;

  return (
    <div className="reservations-page">
      <div className="page-header">
        <h2>My Reservations</h2>
        <p>Track the status of your car rental requests.</p>
      </div>

      {reservations.length === 0 ? (
        <div className="empty-state">
          <Calendar size={48} />
          <p>You haven't made any reservations yet.</p>
        </div>
      ) : (
        <div className="reservations-list">
          {reservations.map((res) => (
            <div key={res._id} className={`reservation-card status-${res.status.toLowerCase()}`}>
              <div className="res-info">
                <div className="res-car-header">
                  <Car size={20} />
                  <h3>{res.car?.brand} {res.car?.model}</h3>
                  <span className={`badge badge-${res.status.toLowerCase()}`}>
                    {res.status}
                  </span>
                </div>

                <div className="res-details-grid">
                  <div className="res-detail">
                    <span className="label">Dates:</span>
                    <span>
                      {new Date(res.startDate).toLocaleDateString()} to {new Date(res.endDate).toLocaleDateString()}
                    </span>
                  </div>
                  <div className="res-detail">
                    <span className="label">Total Price:</span>
                    <span className="price-value">{res.price} DT</span>
                  </div>
                </div>
              </div>

              <div className="res-actions">
                {res.status === 'confirmed' && (
                  <button 
                    className="btn-pay"
                    onClick={() => handlePayment(res._id)}
                  >
                    <CreditCard size={18} />
                    <span>Pay Now</span>
                  </button>
                )}
                
                {res.status === 'Pending' && (
                  <div className="status-note">
                    <Clock size={16} />
                    <span>Awaiting Admin Approval</span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyReservations;