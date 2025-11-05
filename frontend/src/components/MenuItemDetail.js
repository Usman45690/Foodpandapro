import React, { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import axios from 'axios';

const MenuItemDetail = () => {
  const { id } = useParams();
  const [menuItem, setMenuItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchMenuItem();
  }, [id]);

  const fetchMenuItem = async () => {
    try {
      const response = await axios.get(`/orders/api/menu-items/${id}/`);
      setMenuItem(response.data);
      setLoading(false);
    } catch (err) {
      setError('Failed to fetch menu item: ' + err.message);
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="d-flex justify-content-center">
        <div className="spinner-border" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="alert alert-danger">
        <h4>Error</h4>
        <p>{error}</p>
        <button className="btn btn-primary" onClick={fetchMenuItem}>Retry</button>
      </div>
    );
  }

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1>{menuItem.name}</h1>
        <Link to="/menu-items" className="btn btn-secondary">Back to Menu Items</Link>
      </div>

      <div className="row">
        <div className="col-md-6">
          <div className="card">
            <div className="card-header">
              <h5>Menu Item Information</h5>
            </div>
            <div className="card-body">
              <p><strong>Name:</strong> {menuItem.name}</p>
              <p><strong>Description:</strong> {menuItem.description}</p>
              <p><strong>Price:</strong> ${parseFloat(menuItem.price).toFixed(2)}</p>
              <p><strong>Status:</strong> 
                {menuItem.is_available ? (
                  <span className="badge bg-success ms-2">Available</span>
                ) : (
                  <span className="badge bg-danger ms-2">Unavailable</span>
                )}
              </p>
              <p><strong>Created:</strong> {new Date(menuItem.created_at).toLocaleString()}</p>
              <p><strong>Last Updated:</strong> {new Date(menuItem.updated_at).toLocaleString()}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MenuItemDetail;