import React, { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import axios from 'axios';

const RestaurantDetail = () => {
  const { id } = useParams();
  const [restaurant, setRestaurant] = useState(null);
  const [menuItems, setMenuItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchRestaurant();
  }, [id]);

  const fetchRestaurant = async () => {
    try {
      const [restaurantRes, menuItemsRes] = await Promise.all([
        axios.get(`/orders/api/restaurants/${id}/`),
        axios.get('/orders/api/menu-items/')
      ]);
      
      setRestaurant(restaurantRes.data);
      
      // Filter menu items for this restaurant (in a real app, this would be done on the backend)
      const restaurantMenuItems = menuItemsRes.data;
      setMenuItems(restaurantMenuItems);
      
      setLoading(false);
    } catch (err) {
      setError('Failed to fetch restaurant: ' + err.message);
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
        <button className="btn btn-primary" onClick={fetchRestaurant}>Retry</button>
      </div>
    );
  }

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1>{restaurant.name}</h1>
        <Link to="/restaurants" className="btn btn-secondary">Back to Restaurants</Link>
      </div>

      <div className="row">
        <div className="col-md-6">
          <div className="card">
            <div className="card-header">
              <h5>Restaurant Information</h5>
            </div>
            <div className="card-body">
              <p><strong>Name:</strong> {restaurant.name}</p>
              <p><strong>Address:</strong> {restaurant.address}</p>
              <p><strong>Phone:</strong> {restaurant.phone}</p>
              <p><strong>Created:</strong> {new Date(restaurant.created_at).toLocaleString()}</p>
              <p><strong>Last Updated:</strong> {new Date(restaurant.updated_at).toLocaleString()}</p>
            </div>
          </div>
        </div>
        
        <div className="col-md-6">
          <div className="card">
            <div className="card-header">
              <h5>Menu Items</h5>
            </div>
            <div className="card-body">
              {menuItems.length > 0 ? (
                <div className="table-responsive">
                  <table className="table table-striped">
                    <thead>
                      <tr>
                        <th>Item</th>
                        <th>Price</th>
                        <th>Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {menuItems.map(item => (
                        <tr key={item.id}>
                          <td>{item.name}</td>
                          <td>${parseFloat(item.price).toFixed(2)}</td>
                          <td>
                            {item.is_available ? (
                              <span className="badge bg-success">Available</span>
                            ) : (
                              <span className="badge bg-danger">Unavailable</span>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <p>No menu items available.</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RestaurantDetail;