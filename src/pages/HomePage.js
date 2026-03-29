import React from 'react';
import PaymentForm from '../components/PaymentForm';
import './HomePage.css';

const HomePage = () => {
  return (
    <div className="home-page">
      <div className="hero-section">
        <h1>Welcome to Payment Demo</h1>
        <p>Process payments securely with Stripe integration</p>
      </div>
      <PaymentForm />
      <div className="info-section">
        <h3>Test Card Numbers</h3>
        <div className="test-cards">
          <div className="test-card-item">
            <strong>Success:</strong> 4242 4242 4242 4242
          </div>
          <div className="test-card-item">
            <strong>Decline:</strong> 4000 0000 0000 0002
          </div>
          <div className="test-card-item">
            <strong>3D Secure:</strong> 4000 0025 0000 3155
          </div>
        </div>
        <p className="test-info">
          Use any future expiry date, any 3-digit CVC, and any ZIP code for testing.
        </p>
      </div>
    </div>
  );
};

export default HomePage;
