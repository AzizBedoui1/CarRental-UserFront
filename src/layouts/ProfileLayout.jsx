import { Outlet } from 'react-router-dom';
import Sidebar from '../components/Layout/Sidebar';

import '../styles/layouts/profilelayout.css';

const ProfileLayout = () => {
  return (
    <div className="profile-container">
      <Sidebar />
      <section className="profile-content">
        <Outlet />
      </section>
    </div>
  );
};

export default ProfileLayout;