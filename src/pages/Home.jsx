import React from 'react';
import { useNavigate } from 'react-router-dom';
import { MapPin, Car, Wallet, CheckCircle2 } from 'lucide-react';
import '../styles/pages/home.css';

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="home-page">
{/* 1. HERO SECTION */}
      <section className="hero-section">
        {/* New: Dedicated background container for blurring */}
        <div className="hero-bg-wrapper">
          <div className="hero-car-image"></div>
          <div className="hero-overlay"></div>
        </div>

        <div className="hero-content">
          <h1>Experience the road like never before</h1>
          <p>
            Alidunm adipiscing velit semper morbi. Purus non eu 
            cursus porttitor tristique et gravida. Quis nunc interdum 
            gravida ullamcorper.
          </p>
          <button className="btn-primary" onClick={() => navigate('/cars')}>
            View all cars
          </button>
        </div>
      </section>

      {/* 2. FEATURES SECTION */}
      <section className="features-section">
        <div className="container">
          <div className="features-grid">
            <div className="feature-item">
              <div className="icon-wrapper">
                <MapPin size={32} />
              </div>
              <h3>Availability</h3>
              <p>Diam tincidunt tincidunt erat at semper fermentum. Id ultricies quis.</p>
            </div>

            <div className="feature-item">
              <div className="icon-wrapper">
                <Car size={32} />
              </div>
              <h3>Comfort</h3>
              <p>Gravida auctor fermentum morbi vulputate ac egestas orcietium convallis.</p>
            </div>

            <div className="feature-item">
              <div className="icon-wrapper">
                <Wallet size={32} />
              </div>
              <h3>Savings</h3>
              <p>Pretium convallis id diam sed commodo vestibulum lobortis volutpat.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. INFO SECTION WITH STEPS */}
      <section className="info-section">
        <div className="container info-flex">
          <div className="info-image-container">
            <div className="info-image-placeholder">
              {/* This matches the blurred image on the left of your screenshot */}
            </div>
          </div>

          <div className="info-steps">
            <div className="step-item">
              <div className="step-number">1</div>
              <div className="step-text">
                <h4>Erat at semper</h4>
                <p>Non amet fermentum est in enim at sit ullamcorper. Sit elementum rhoncus nam feugiat. Risus sem fermentum...</p>
              </div>
            </div>

            <div className="step-item">
              <div className="step-number">2</div>
              <div className="step-text">
                <h4>Urna nec vivamus risus duis arcu</h4>
                <p>Aliquam adipiscing velit semper morbi. Purus non eu cursus porttitor tristique et gravida. Quis nunc interdum gravida ullamcorper.</p>
              </div>
            </div>

            <div className="step-item">
              <div className="step-number">3</div>
              <div className="step-text">
                <h4>Lobortis euismod imperdiet tempus</h4>
                <p>Viverra scelerisque mauris et nullam molestie et. Augue adipiscing praesent nisl cras nunc luctus viverra nisi.</p>
              </div>
            </div>

            <div className="step-item">
              <div className="step-number">4</div>
              <div className="step-text">
                <h4>Cras nulla aliquet nam eleifend amet et</h4>
                <p>Aliquam adipiscing velit semper morbi. Purus non eu cursus porttitor tristique et gravida. Quis nunc interdum gravida ullamcorper sed integer.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;