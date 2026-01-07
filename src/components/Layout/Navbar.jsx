
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Car, User, LogOut, Menu, ChevronDown, UserPlus, LogIn } from 'lucide-react';
import { useState } from 'react';

import '../../styles/components/navbar.css'

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false); 
  const [showDropdown, setShowDropdown] = useState(false); 

  const handleLogout = () => {
    logout();
    setShowDropdown(false);
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        
        {/* 1. LEFT: Logo */}
        <div className="navbar-left">
          <Link to="/" className="navbar-logo">
            <Car size={24} />
            <span>DriveSelect</span>
          </Link>
        </div>

        {/* 2. CENTER: Main Links */}
        <div className="navbar-center">
          <Link to="/" className="nav-item">Home</Link>
          <Link to="/cars" className="nav-item">Fleet</Link>
          <Link to="/about" className="nav-item">About</Link>
          <Link to="/contact" className="nav-item">Contact Us</Link>
        </div>

        {/* 3. RIGHT: Dropdown Section */}
        <div className="navbar-right">
          <div className="profile-dropdown-container">
            <button 
              className="profile-trigger" 
              onClick={() => setShowDropdown(!showDropdown)}
            >
              <div className="user-avatar">
                <User size={20} />
              </div>
              <span className="user-name-text">
                {user ? user.firstName : 'Account'}
              </span>
              <ChevronDown size={14} className={showDropdown ? 'rotate' : ''} />
            </button>

            {showDropdown && (
              <div className="dropdown-menu">
                {user ? (
                  <>
                    <div className="dropdown-header">
                      <p className="user-email">{user.email}</p>
                    </div>
                    <Link to="/profile" className="dropdown-item" onClick={() => setShowDropdown(false)}>
                      <User size={16} />
                      <span>My Profile</span>
                    </Link>
                    <hr />
                    <button onClick={handleLogout} className="dropdown-item logout-item">
                      <LogOut size={16} />
                      <span>Logout</span>
                    </button>
                  </>
                ) : (
                  <>
                    <Link to="/login" className="dropdown-item" onClick={() => setShowDropdown(false)}>
                      <LogIn size={16} />
                      <span>Sign In</span>
                    </Link>
                    <Link to="/register" className="dropdown-item" onClick={() => setShowDropdown(false)}>
                      <UserPlus size={16} />
                      <span>Create Account</span>
                    </Link>
                  </>
                )}
              </div>
            )}
          </div>
          
          <button className="mobile-menu-toggle" onClick={() => setIsOpen(!isOpen)}>
            <Menu size={24} />
          </button>
        </div>
      </div>


      {/* Mobile Menu Overlay */}
      {isOpen && (
        <div className="mobile-menu">
          <Link to="/" onClick={() => setIsOpen(false)}>Home</Link>
          <Link to="/cars" onClick={() => setIsOpen(false)}>Fleet</Link>
          {user ? (
            <>
              <Link to="/profile" onClick={() => setIsOpen(false)}>Profile</Link>
              <button onClick={handleLogout}>Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" onClick={() => setIsOpen(false)}>Login</Link>
              <Link to="/register" onClick={() => setIsOpen(false)}>Register</Link>
            </>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;