import React from 'react';

const ErrorAlert = ({ title = "Error", message, onRetry }) => {
  return (
    <div className="alert alert-danger alert-dismissible fade show" role="alert">
      <h4 className="alert-heading">
        <i className="fas fa-exclamation-triangle me-2"></i>
        {title}
      </h4>
      <p>{message}</p>
      {onRetry && (
        <button className="btn btn-outline-danger" onClick={onRetry}>
          <i className="fas fa-redo me-1"></i>
          Try Again
        </button>
      )}
      <button type="button" className="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
    </div>
  );
};

export default ErrorAlert;