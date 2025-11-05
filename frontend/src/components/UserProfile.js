import React, { useState, useEffect } from 'react';
import axios from 'axios';

const UserProfile = ({ token, onLogout }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchUserProfile();
  }, [token]);

  const fetchUserProfile = async () => {
    if (!token) return;
    
    try {
      setLoading(true);
      const response = await axios.get('/orders/api/current-user/', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      
      setUser(response.data);
      setError('');
    } catch (err) {
      setError('Failed to fetch user profile');
      console.error('Profile error:', err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="text-center py-5">Loading user profile...</div>;
  }

  if (error) {
    return <div className="alert alert-danger m-3">{error}</div>;
  }

  return (
    <div className="container py-5">
      <div className="row">
        <div className="col-12">
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h2>User Profile</h2>
            <button className="btn btn-outline-danger" onClick={onLogout}>
              Logout
            </button>
          </div>
          
          {user && (
            <div className="card">
              <div className="card-body">
                <h5 className="card-title">{user.username}</h5>
                <p className="card-text">
                  <strong>ID:</strong> {user.id}<br />
                  <strong>Email:</strong> {user.email || 'Not provided'}<br />
                  <strong>First Name:</strong> {user.first_name || 'Not provided'}<br />
                  <strong>Last Name:</strong> {user.last_name || 'Not provided'}
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default UserProfile;