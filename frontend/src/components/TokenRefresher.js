import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { getRefreshToken, setAuthTokens, clearAuthTokens } from './api';

const TokenRefresher = ({ onTokenRefresh, onTokenError }) => {
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [lastRefresh, setLastRefresh] = useState(null);

  // Function to refresh the token
  const refreshToken = async () => {
    if (isRefreshing) return;
    
    setIsRefreshing(true);
    
    try {
      const refreshToken = getRefreshToken();
      if (!refreshToken) {
        throw new Error('No refresh token available');
      }
      
      const response = await axios.post('/api/token/refresh/', {
        refresh: refreshToken
      });
      
      const { access, refresh } = response.data;
      setAuthTokens(access, refresh);
      
      setLastRefresh(new Date());
      onTokenRefresh && onTokenRefresh(access, refresh);
    } catch (error) {
      console.error('Token refresh failed:', error);
      clearAuthTokens();
      onTokenError && onTokenError(error);
    } finally {
      setIsRefreshing(false);
    }
  };

  // Expose refresh function to parent components
  useEffect(() => {
    // Add to window object for debugging purposes
    window.refreshToken = refreshToken;
  }, []);

  return (
    <div className="card mt-3">
      <div className="card-header">
        <h5 className="mb-0">
          <i className="fas fa-sync-alt me-2"></i>
          Token Refresher
        </h5>
      </div>
      <div className="card-body">
        <p className="mb-2">
          <strong>Last Refresh:</strong> {lastRefresh ? lastRefresh.toLocaleString() : 'Never'}
        </p>
        <button 
          className="btn btn-outline-primary"
          onClick={refreshToken}
          disabled={isRefreshing}
        >
          {isRefreshing ? (
            <>
              <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
              Refreshing...
            </>
          ) : (
            <>
              <i className="fas fa-sync-alt me-2"></i>
              Refresh Token
            </>
          )}
        </button>
        <small className="d-block mt-2 text-muted">
          Manually refresh your access token before it expires
        </small>
      </div>
    </div>
  );
};

export default TokenRefresher;