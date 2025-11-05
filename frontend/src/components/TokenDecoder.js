import React, { useState } from 'react';
import axios from 'axios';

const TokenDecoder = () => {
  const [token, setToken] = useState('');
  const [tokenType, setTokenType] = useState('access');
  const [decodedData, setDecodedData] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleDecode = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setDecodedData(null);
    
    try {
      const response = await axios.post('/orders/api/decode-token/', {
        token: token,
        type: tokenType
      });
      
      setDecodedData(response.data);
    } catch (err) {
      setError('Failed to decode token');
      console.error('Decode error:', err);
    } finally {
      setLoading(false);
    }
  };

  const formatTimestamp = (timestamp) => {
    if (!timestamp) return 'N/A';
    const date = new Date(timestamp * 1000);
    return date.toLocaleString();
  };

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-md-8">
          <div className="card">
            <div className="card-header">
              <h3>JWT Token Decoder</h3>
            </div>
            <div className="card-body">
              {error && <div className="alert alert-danger">{error}</div>}
              
              <form onSubmit={handleDecode}>
                <div className="mb-3">
                  <label htmlFor="token" className="form-label">JWT Token</label>
                  <textarea
                    className="form-control"
                    id="token"
                    rows="4"
                    value={token}
                    onChange={(e) => setToken(e.target.value)}
                    placeholder="Enter your JWT token here..."
                    required
                  />
                </div>
                
                <div className="mb-3">
                  <label htmlFor="tokenType" className="form-label">Token Type</label>
                  <select
                    className="form-select"
                    id="tokenType"
                    value={tokenType}
                    onChange={(e) => setTokenType(e.target.value)}
                  >
                    <option value="access">Access Token</option>
                    <option value="refresh">Refresh Token</option>
                  </select>
                </div>
                
                <button 
                  type="submit" 
                  className="btn btn-primary"
                  disabled={loading}
                >
                  {loading ? 'Decoding...' : 'Decode Token'}
                </button>
              </form>
              
              {decodedData && (
                <div className="mt-4">
                  <h4>Decoded Token Information</h4>
                  <div className="table-responsive">
                    <table className="table table-bordered">
                      <tbody>
                        <tr>
                          <td><strong>Token Type</strong></td>
                          <td>{decodedData.token_type}</td>
                        </tr>
                        <tr>
                          <td><strong>User ID</strong></td>
                          <td>{decodedData.user_id || 'N/A'}</td>
                        </tr>
                        <tr>
                          <td><strong>Expires At</strong></td>
                          <td>{formatTimestamp(decodedData.expires_at)}</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  
                  <h5>Payload Data</h5>
                  <pre className="bg-light p-3 rounded">
                    {JSON.stringify(decodedData.payload, null, 2)}
                  </pre>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TokenDecoder;