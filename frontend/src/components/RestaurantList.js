import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import LoadingSpinner from './LoadingSpinner';
import ErrorAlert from './ErrorAlert';

const RestaurantList = () => {
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchRestaurants();
  }, []);

  const fetchRestaurants = async () => {
    try {
      setLoading(true);
      const response = await axios.get('/orders/api/restaurants/');
      setRestaurants(response.data);
      setError(null);
    } catch (err) {
      setError('Failed to fetch restaurants');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <LoadingSpinner message="Loading restaurants..." />;

  if (error) return (
    <div className="container py-5">
      <ErrorAlert 
        title="Restaurants Error" 
        message={error} 
        onRetry={fetchRestaurants} 
      />
    </div>
  );

  return (
    <div className="container py-5">
      <div className="row">
        <div className="col-12">
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h2>
              <i className="fas fa-store me-2"></i>
              Restaurants
            </h2>
            <button className="btn btn-primary">
              <i className="fas fa-plus me-1"></i>
              Add Restaurant
            </button>
          </div>
        </div>
      </div>

      {restaurants.length === 0 ? (
        <div className="card border-0 shadow-sm">
          <div className="card-body text-center py-5">
            <div className="display-1 text-muted mb-3">
              <i className="fas fa-store"></i>
            </div>
            <h4 className="mb-3">No restaurants found</h4>
            <p className="text-muted mb-4">
              Add your first restaurant to get started
            </p>
            <button className="btn btn-primary">
              Add Restaurant
            </button>
          </div>
        </div>
      ) : (
        <div className="row">
          {restaurants.map(restaurant => (
            <div key={restaurant.id} className="col-lg-4 col-md-6 mb-4">
              <div className="card h-100 border-0 shadow-sm">
                {restaurant.image ? (
                  <img 
                    src={restaurant.image} 
                    className="card-img-top" 
                    alt={restaurant.name}
                    style={{ height: '200px', objectFit: 'cover' }}
                  />
                ) : (
                  <div className="bg-light d-flex align-items-center justify-content-center" style={{ height: '200px' }}>
                    <i className="fas fa-image fa-3x text-muted"></i>
                  </div>
                )}
                <div className="card-body d-flex flex-column">
                  <h5 className="card-title">{restaurant.name}</h5>
                  <p className="card-text text-muted flex-grow-1">
                    {restaurant.description || 'No description available'}
                  </p>
                  <p className="text-muted mb-2">
                    <i className="fas fa-map-marker-alt me-2"></i>
                    {restaurant.address}
                  </p>
                  <p className="text-muted mb-3">
                    <i className="fas fa-phone me-2"></i>
                    {restaurant.phone}
                  </p>
                  <Link to={`/restaurants/${restaurant.id}`} className="btn btn-primary mt-auto">
                    View Details
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default RestaurantList;