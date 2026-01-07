import { Link } from 'react-router-dom';
import { Car, Mail, Phone, MapPin } from 'lucide-react';

import '../../styles/components/footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-brand">
          <div className="logo">
            <Car size={20} />
            <span>DriveSelect</span>
          </div>
          <p>Premium car rental services.</p>
        </div>

        <div className="footer-links">
          <h4>Links</h4>
          <Link to="/">Home</Link>
          <Link to="/cars">Fleet</Link>
        </div>

        <div className="footer-contact">
          <h4>Contact</h4>
          <p><MapPin size={16} /> Tunis, Tunisia</p>
          <p><Phone size={16} /> +216 71 000 000</p>
          <p><Mail size={16} /> support@driveselect.tn</p>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} DriveSelect. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;