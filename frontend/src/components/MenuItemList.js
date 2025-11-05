import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import LoadingSpinner from './LoadingSpinner';
import ErrorAlert from './ErrorAlert';

const MenuItemList = () => {
  const [menuItems, setMenuItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchMenuItems();
  }, []);

  const fetchMenuItems = async () => {
    try {
      setLoading(true);
      const response = await axios.get('/orders/api/menu-items/');
      setMenuItems(response.data);
      setError(null);
    } catch (err) {
      setError('Failed to fetch menu items');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <LoadingSpinner message="Loading menu items..." />;

  if (error) return (
    <div className="container py-5">
      <ErrorAlert 
        title="Menu Items Error" 
        message={error} 
        onRetry={fetchMenuItems} 
      />
    </div>
  );

  return (
    <div className="container py-5">
      <div className="row">
        <div className="col-12">
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h2>
              <i className="fas fa-utensils me-2"></i>
              Menu Items
            </h2>
            <button className="btn btn-primary">
              <i className="fas fa-plus me-1"></i>
              Add Menu Item
            </button>
          </div>
        </div>
      </div>

      {menuItems.length === 0 ? (
        <div className="card border-0 shadow-sm">
          <div className="card-body text-center py-5">
            <div className="display-1 text-muted mb-3">
              <i className="fas fa-utensils"></i>
            </div>
            <h4 className="mb-3">No menu items found</h4>
            <p className="text-muted mb-4">
              Add your first menu item to get started
            </p>
            <button className="btn btn-primary">
              Add Menu Item
            </button>
          </div>
        </div>
      ) : (
        <div className="row">
          {menuItems.map(item => (
            <div key={item.id} className="col-lg-4 col-md-6 mb-4">
              <div className="card h-100 border-0 shadow-sm">
                <div className="card-body d-flex flex-column">
                  <h5 className="card-title">{item.name}</h5>
                  <p className="card-text text-muted flex-grow-1">
                    {item.description || 'No description available'}
                  </p>
                  <div className="mt-auto">
                    <p className="text-success fw-bold fs-5 mb-3">
                      ${item.price}
                    </p>
                    <div className="d-flex justify-content-between">
                      <Link to={`/menu-items/${item.id}`} className="btn btn-outline-primary">
                        View Details
                      </Link>
                      <button className="btn btn-primary">
                        <i className="fas fa-shopping-cart"></i>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MenuItemList;