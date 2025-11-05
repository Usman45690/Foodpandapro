import React from 'react';
import { Link } from 'react-router-dom';

const NotFound = () => {
  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-lg-8">
          <div className="text-center">
            <div className="display-1 text-primary mb-4">
              <i className="fas fa-exclamation-triangle"></i>
            </div>
            <h1 className="display-4 fw-bold mb-3">404 - Page Not Found</h1>
            <p className="lead text-muted mb-4">
              Oops! The page you're looking for doesn't exist or has been moved.
            </p>
            <div className="d-flex justify-content-center gap-3">
              <Link to="/" className="btn btn-primary btn-lg px-4 py-2">
                <i className="fas fa-home me-2"></i>
                Go Home
              </Link>
              <Link to="/dashboard" className="btn btn-outline-primary btn-lg px-4 py-2">
                <i className="fas fa-chart-line me-2"></i>
                Dashboard
              </Link>
            </div>
            
            <div className="mt-5 p-4 bg-light rounded">
              <h5 className="mb-3">Need Help?</h5>
              <p className="mb-0">
                If you believe this is an error, please contact our support team.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NotFound;