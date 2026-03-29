import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { loadStripe } from '@stripe/stripe-js';
import { Elements } from '@stripe/react-stripe-js';
import HomePage from './pages/HomePage';
import TransactionsPage from './pages/TransactionsPage';
import './App.css';

const stripePromise = loadStripe(process.env.REACT_APP_STRIPE_PUBLISHABLE_KEY);

function App() {
  return (
    <Elements stripe={stripePromise}>
      <Router>
        <div className="App">
          <nav className="navbar">
            <div className="nav-container">
              <h1 className="nav-title">Payment Demo</h1>
              <div className="nav-links">
                <Link to="/" className="nav-link">Payment</Link>
                <Link to="/transactions" className="nav-link">Transactions</Link>
              </div>
            </div>
          </nav>

          <main className="main-content">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/transactions" element={<TransactionsPage />} />
            </Routes>
          </main>
        </div>
      </Router>
    </Elements>
  );
}

export default App;
