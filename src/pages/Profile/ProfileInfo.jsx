import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { User, Mail, CreditCard, Phone, Calendar } from 'lucide-react';

import '../../styles/pages/profile/ProfileInfo.css';

const ProfileInfo = () => {
  const { user } = useAuth();

  if (!user) return <div className="loader">Loading profile...</div>;

  return (
    <div className="profile-info-page">
      <div className="page-header">
        <h2>Account Information</h2>
        <p>Manage your personal details and account settings.</p>
      </div>

      <div className="info-grid">
        {/* Profile Card */}
        <div className="info-card">
          <div className="info-section-title">
            <User size={20} />
            <h3>Personal Details</h3>
          </div>
          
          <div className="info-group">
            <label>Full Name</label>
            <p>{user.firstName} {user.lastName}</p>
          </div>

          <div className="info-group">
            <label>Email Address</label>
            <div className="info-with-icon">
              <Mail size={16} />
              <p>{user.email}</p>
            </div>
          </div>
        </div>

        {/* Identity & Contact Card */}
        <div className="info-card">
          <div className="info-section-title">
            <CreditCard size={20} />
            <h3>Identity & Contact</h3>
          </div>

          <div className="info-group">
            <label>Identity Card Number (CIN)</label>
            <p className="id-badge">{user.identityCardNumber}</p>
          </div>

          <div className="info-group">
            <label>Phone Number</label>
            <div className="info-with-icon">
              <Phone size={16} />
              <p>{user.phoneNumber || 'Not provided'}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="account-meta">
        <p>
          <Calendar size={14} />
          Account type: <strong>Customer</strong>
        </p>
      </div>
    </div>
  );
};

export default ProfileInfo;