import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldAlert, Home } from 'lucide-react';

const Unauthorized = () => {
  return (
    <div className="auth-container flex-column text-center">
      <div className="mb-4 text-danger animate-bounce">
        <ShieldAlert size={100} strokeWidth={1.5} />
      </div>
      <h1 className="fw-bold display-5 mb-2 text-dark">Access Restricted</h1>
      <p className="text-muted mb-4 fs-5">
        Oops! You don't have the administrative privileges <br /> 
        required to access this NexusFlow module.
      </p>
      <div className="d-flex justify-content-center">
        <Link to="/" className="btn-primary-nf py-3 px-5" style={{ width: 'auto' }}>
          <Home size={20} className="me-2" /> Return to Secure Dashboard
        </Link>
      </div>
    </div>
  );
};

// IMPORTANT: Add this line below!
export default Unauthorized;