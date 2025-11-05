import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

const Dashboard = () => {
  const [stats, setStats] = useState({
    orders: 0,
    restaurants: 0,
    menuItems: 0,
    cartItems: 0
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      setLoading(true);
      
      // Fetch all stats in parallel
      const [ordersRes, restaurantsRes, menuItemsRes, cartRes] = await Promise.all([
        axios.get('/orders/api/orders/'),
        axios.get('/orders/api/restaurants/'),
        axios.get('/orders/api/menu-items/'),
        axios.get('/cart/1/') // Assuming user ID 1 for demo
      ]);
      
      setStats({
        orders: ordersRes.data.length,
        restaurants: restaurantsRes.data.length,
        menuItems: menuItemsRes.data.length,
        cartItems: cartRes.data.total_items
      });
      
      setError(null);
    } catch (err) {
      setError('Failed to fetch dashboard stats');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const statCards = [
    {
      title: 'Total Orders',
      value: stats.orders,
      icon: '📋',
      color: 'primary',
      link: '/orders'
    },
    {
      title: 'Restaurants',
      value: stats.restaurants,
      icon: '🏪',
      color: 'success',
      link: '/restaurants'
    },
    {
      title: 'Menu Items',
      value: stats.menuItems,
      icon: '🍽️',
      color: 'warning',
      link: '/menu-items'
    },
    {
      title: 'Cart Items',
      value: stats.cartItems,
      icon: '🛒',
      color: 'info',
      link: '/cart'
    }
  ];

  if (loading) return (
    <div className="container py-5">
      <div className="text-center">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
        <p className="mt-2">Loading dashboard...</p>
      </div>
    </div>
  );

  if (error) return (
    <div className="container py-5">
      <div className="alert alert-danger" role="alert">
        <h4 className="alert-heading">Error</h4>
        <p>{error}</p>
        <button className="btn btn-outline-danger" onClick={fetchStats}>
          Try Again
        </button>
      </div>
    </div>
  );

  return (
    <div className="container py-5">
      <div className="row">
        <div className="col-12">
          <h1 className="mb-4">
            <i className="fas fa-chart-line me-2"></i>
            Dashboard
          </h1>
          <p className="text-muted mb-4">
            Welcome to your FoodOrder Pro dashboard. Here's an overview of your system.
          </p>
        </div>
      </div>

      <div className="row g-4 mb-5">
        {statCards.map((stat, index) => (
          <div key={index} className="col-lg-3 col-md-6">
            <Link to={stat.link} className="text-decoration-none">
              <div className="card border-0 shadow-sm h-100">
                <div className="card-body text-center">
                  <div className="display-4 mb-3 text-primary">
                    {stat.icon}
                  </div>
                  <h3 className="card-title mb-2">{stat.value}</h3>
                  <p className="card-text text-muted mb-0">{stat.title}</p>
                </div>
              </div>
            </Link>
          </div>
        ))}
      </div>

      <div className="row">
        <div className="col-lg-8">
          <div className="card border-0 shadow-sm">
            <div className="card-header bg-primary text-white">
              <h5 className="mb-0">
                <i className="fas fa-chart-bar me-2"></i>
                Recent Activity
              </h5>
            </div>
            <div className="card-body">
              <div className="list-group list-group-flush">
                <div className="list-group-item">
                  <div className="d-flex">
                    <div className="flex-shrink-0">
                      <i className="fas fa-clipboard-list fa-lg text-primary"></i>
                    </div>
                    <div className="flex-grow-1 ms-3">
                      <h6 className="mb-1">New Order Created</h6>
                      <p className="mb-1 text-muted">Order #1234 was created 2 hours ago</p>
                      <small className="text-muted">Today, 10:30 AM</small>
                    </div>
                  </div>
                </div>
                <div className="list-group-item">
                  <div className="d-flex">
                    <div className="flex-shrink-0">
                      <i className="fas fa-store fa-lg text-success"></i>
                    </div>
                    <div className="flex-grow-1 ms-3">
                      <h6 className="mb-1">New Restaurant Added</h6>
                      <p className="mb-1 text-muted">Burger Palace was added to the system</p>
                      <small className="text-muted">Yesterday, 3:45 PM</small>
                    </div>
                  </div>
                </div>
                <div className="list-group-item">
                  <div className="d-flex">
                    <div className="flex-shrink-0">
                      <i className="fas fa-utensils fa-lg text-warning"></i>
                    </div>
                    <div className="flex-grow-1 ms-3">
                      <h6 className="mb-1">Menu Item Updated</h6>
                      <p className="mb-1 text-muted">Cheeseburger price updated</p>
                      <small className="text-muted">Yesterday, 11:20 AM</small>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="col-lg-4">
          <div className="card border-0 shadow-sm">
            <div className="card-header bg-info text-white">
              <h5 className="mb-0">
                <i className="fas fa-bell me-2"></i>
                Notifications
              </h5>
            </div>
            <div className="card-body">
              <div className="alert alert-warning mb-3">
                <h6 className="alert-heading">
                  <i className="fas fa-exclamation-triangle me-1"></i>
                  Low Stock
                </h6>
                <p className="mb-0">Cheeseburger is running low on stock</p>
              </div>
              <div className="alert alert-info mb-0">
                <h6 className="alert-heading">
                  <i className="fas fa-info-circle me-1"></i>
                  New Feature
                </h6>
                <p className="mb-0">Customer reviews are now available</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;