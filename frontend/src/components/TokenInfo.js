import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { getAccessToken, getRefreshToken } from './api';

const TokenInfo = () => {
  const [accessTokenInfo, setAccessTokenInfo] = useState(null);
  const [refreshTokenInfo, setRefreshTokenInfo] = useState(null);
  const [error, setError] = useState('');

  const decodeToken = async (token, type) => {
    try {
      const response = await axios.post('/orders/api/decode-token/', {
        token: token,
        type: type
      });
      return response.data;
    } catch (err) {
      console.error(`Error decoding ${type} token:`, err);
      return null;
    }
  };

  const fetchTokenInfo = async () => {
    setError('');
    const accessToken = getAccessToken();
    const refreshToken = getRefreshToken();
    
    if (accessToken) {
      const accessInfo = await decodeToken(accessToken, 'access');
      setAccessTokenInfo(accessInfo);
    }
    
    if (refreshToken) {
      const refreshInfo = await decodeToken(refreshToken, 'refresh');
      setRefreshTokenInfo(refreshInfo);
    }
    
    if (!accessToken && !refreshToken) {
      setError('No tokens found. Please login first.');
    }
  };

  useEffect(() => {
    fetchTokenInfo();
  }, []);

  const formatTimestamp = (timestamp) => {
    if (!timestamp) return 'N/A';
    const date = new Date(timestamp * 1000);
    return `${date.toLocaleString()} (${date.toLocaleTimeString()})`;
  };

  const timeUntilExpiration = (exp) => {
    if (!exp) return 'N/A';
    const now = new Date();
    const expDate = new Date(exp * 1000);
    const diffMs = expDate - now;
    const diffMins = Math.floor(diffMs / 60000);
    
    if (diffMins < 0) {
      return 'Expired';
    } else if (diffMins < 1) {
      return 'Less than a minute';
    } else {
      return `${diffMins} minute${diffMins !== 1 ? 's' : ''}`;
    }
  };

  return (
    <div className="container py-4">
      <div className="row">
        <div className="col-12">
          <h2>
            <i className="fas fa-key me-2"></i>
            Token Information
          </h2>
          <p className="text-muted">
            View details about your JWT tokens
          </p>
          
          {error && (
            <div className="alert alert-warning">
              {error}
            </div>
          )}
          
          <div className="d-flex justify-content-between align-items-center mb-3">
            <button 
              className="btn btn-outline-primary"
              onClick={fetchTokenInfo}
            >
              <i className="fas fa-sync-alt me-2"></i>
              Refresh Token Info
            </button>
          </div>
          
          <div className="row">
            {/* Access Token Card */}
            <div className="col-md-6 mb-4">
              <div className="card h-100 shadow-sm">
                <div className="card-header bg-primary text-white">
                  <h5 className="mb-0">
                    <i className="fas fa-sign-in-alt me-2"></i>
                    Access Token
                  </h5>
                </div>
                <div className="card-body">
                  {accessTokenInfo ? (
                    <>
                      <div className="mb-3">
                        <h6 className="text-muted">Token Type</h6>
                        <p className="mb-2">
                          <span className="badge bg-primary">{accessTokenInfo.token_type}</span>
                        </p>
                        
                        <h6 className="text-muted">User ID</h6>
                        <p className="mb-2">{accessTokenInfo.user_id || 'N/A'}</p>
                        
                        <h6 className="text-muted">Expiration</h6>
                        <p className="mb-2">
                          {accessTokenInfo.expires_at ? formatTimestamp(accessTokenInfo.expires_at) : 'N/A'}
                        </p>
                        
                        <h6 className="text-muted">Time Until Expiration</h6>
                        <p className="mb-2">
                          <span className={`badge ${timeUntilExpiration(accessTokenInfo.expires_at) === 'Expired' ? 'bg-danger' : 'bg-success'}`}>
                            {timeUntilExpiration(accessTokenInfo.expires_at)}
                          </span>
                        </p>
                      </div>
                      
                      <div>
                        <h6 className="text-muted">Payload</h6>
                        <pre className="bg-light p-3 rounded small">
                          {JSON.stringify(accessTokenInfo.payload, null, 2)}
                        </pre>
                      </div>
                    </>
                  ) : (
                    <p className="text-muted">No access token information available</p>
                  )}
                </div>
              </div>
            </div>
            
            {/* Refresh Token Card */}
            <div className="col-md-6 mb-4">
              <div className="card h-100 shadow-sm">
                <div className="card-header bg-success text-white">
                  <h5 className="mb-0">
                    <i className="fas fa-redo me-2"></i>
                    Refresh Token
                  </h5>
                </div>
                <div className="card-body">
                  {refreshTokenInfo ? (
                    <>
                      <div className="mb-3">
                        <h6 className="text-muted">Token Type</h6>
                        <p className="mb-2">
                          <span className="badge bg-success">{refreshTokenInfo.token_type}</span>
                        </p>
                        
                        <h6 className="text-muted">User ID</h6>
                        <p className="mb-2">{refreshTokenInfo.user_id || 'N/A'}</p>
                        
                        <h6 className="text-muted">Expiration</h6>
                        <p className="mb-2">
                          {refreshTokenInfo.expires_at ? formatTimestamp(refreshTokenInfo.expires_at) : 'N/A'}
                        </p>
                        
                        <h6 className="text-muted">Time Until Expiration</h6>
                        <p className="mb-2">
                          <span className={`badge ${timeUntilExpiration(refreshTokenInfo.expires_at) === 'Expired' ? 'bg-danger' : 'bg-success'}`}>
                            {timeUntilExpiration(refreshTokenInfo.expires_at)}
                          </span>
                        </p>
                      </div>
                      
                      <div>
                        <h6 className="text-muted">Payload</h6>
                        <pre className="bg-light p-3 rounded small">
                          {JSON.stringify(refreshTokenInfo.payload, null, 2)}
                        </pre>
                      </div>
                    </>
                  ) : (
                    <p className="text-muted">No refresh token information available</p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TokenInfo;