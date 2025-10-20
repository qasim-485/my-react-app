import React from 'react';
import { Link } from 'react-router-dom';

function LandingPage() {
  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f0f0f0', display: 'flex', justifyContent: 'center', alignItems: 'center', textAlign: 'center' }}>
      <div>
        <h1 style={{ fontSize: '32px', color: '#007bff', marginBottom: '10px' }}>Welcome to My App</h1>
        <p style={{ fontSize: '18px', color: '#333', marginBottom: '20px' }}>Two services powered by React!</p>
        <Link to="/login" style={{ color: '#fff', backgroundColor: '#007bff', padding: '10px 20px', textDecoration: 'none', borderRadius: '5px' }}>
          Go to Login
        </Link>
      </div>
    </div>
  );
}

export default LandingPage;