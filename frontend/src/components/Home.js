import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-lg-10">
          <div className="text-center mb-5">
            <h1 className="display-4 fw-bold text-primary mb-3">
              Welcome to FoodOrder Pro
            </h1>
            <p className="lead text-muted mb-4">
              The ultimate solution for managing restaurant orders, menus, and customer carts
            </p>
            <div className="d-flex justify-content-center gap-3">
              <Link to="/dashboard" className="btn btn-primary btn-lg px-4 py-2">
                📊 View Dashboard
              </Link>
              <Link to="/orders" className="btn btn-outline-primary btn-lg px-4 py-2">
                📋 View Orders
              </Link>
            </div>
          </div>

          <div className="row g-4">
            <div className="col-md-4">
              <div className="card h-100 border-0 shadow-sm">
                <div className="card-body text-center">
                  <div className="display-3 text-primary mb-3">📋</div>
                  <h5 className="card-title">Order Management</h5>
                  <p className="card-text text-muted">
                    Create, track, and manage all your restaurant orders in one place
                  </p>
                  <Link to="/orders" className="btn btn-outline-primary">
                    Manage Orders
                  </Link>
                </div>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card h-100 border-0 shadow-sm">
                <div className="card-body text-center">
                  <div className="display-3 text-success mb-3">🍽️</div>
                  <h5 className="card-title">Menu Management</h5>
                  <p className="card-text text-muted">
                    Organize your restaurant menus and items with ease
                  </p>
                  <Link to="/menu-items" className="btn btn-outline-success">
                    View Menus
                  </Link>
                </div>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card h-100 border-0 shadow-sm">
                <div className="card-body text-center">
                  <div className="display-3 text-warning mb-3">🛒</div>
                  <h5 className="card-title">Shopping Cart</h5>
                  <p className="card-text text-muted">
                    Manage customer carts and streamline the ordering process
                  </p>
                  <Link to="/cart" className="btn btn-outline-warning">
                    View Cart
                  </Link>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-5 p-4 bg-light rounded">
            <h3 className="mb-3">🚀 Advanced Features</h3>
            <div className="row">
              <div className="col-md-6">
                <ul className="list-unstyled">
                  <li className="mb-2">
                    <span className="text-success">✓</span> Real-time order tracking
                  </li>
                  <li className="mb-2">
                    <span className="text-success">✓</span> Multi-restaurant support
                  </li>
                  <li className="mb-2">
                    <span className="text-success">✓</span> Interactive menu management
                  </li>
                </ul>
              </div>
              <div className="col-md-6">
                <ul className="list-unstyled">
                  <li className="mb-2">
                    <span className="text-success">✓</span> Beautiful responsive design
                  </li>
                  <li className="mb-2">
                    <span className="text-success">✓</span> Advanced cart functionality
                  </li>
                  <li className="mb-2">
                    <span className="text-success">✓</span> RESTful API integration
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;