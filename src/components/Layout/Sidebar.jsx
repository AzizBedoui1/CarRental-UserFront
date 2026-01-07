import { NavLink } from 'react-router-dom';
import { User, Calendar, FileText } from 'lucide-react';

import '../../styles/components/sidebar.css';

const Sidebar = () => {
  return (
    <aside className="sidebar">
      <h3 className="sidebar-title">My Account</h3>
      <nav className="sidebar-nav">
        <NavLink to="/profile" end className="sidebar-item">
          <User size={20} />
          <span>Profile Info</span>
        </NavLink>
        
        <NavLink to="/profile/reservations" className="sidebar-item">
          <Calendar size={20} />
          <span>Reservations</span>
        </NavLink>
        
        <NavLink to="/profile/contracts" className="sidebar-item">
          <FileText size={20} />
          <span>Contracts</span>
        </NavLink>
      </nav>
    </aside>
  );
};

export default Sidebar;