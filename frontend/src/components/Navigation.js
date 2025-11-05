import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navigation = ({ token, onLogout }) => {
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  // Navigation items with icons
  const navItems = [
    { path: '/dashboard', label: 'Dashboard', icon: '📊' },
    { path: '/orders', label: 'Orders', icon: '📋' },
    { path: '/restaurants', label: 'Restaurants', icon: '🏪' },
    { path: '/menu-items', label: 'Menu', icon: '🍽️' },
    { path: '/cart', label: 'Cart', icon: '🛒' },
    { path: '/token-info', label: 'Token Info', icon: '🔑' },
  ];

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-primary shadow-sm">
      <div className="container-fluid">
        <Link className="navbar-brand d-flex align-items-center" to="/">
          <span className="me-2">🍔</span>
          <span className="fw-bold">FoodOrder Pro</span>
        </Link>
        
        <button 
          className="navbar-toggler border-0" 
          type="button" 
          onClick={toggleMenu}
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        
        <div className={`collapse navbar-collapse ${isMenuOpen ? 'show' : ''}`} id="navbarNav">
          {token && (
            <ul className="navbar-nav me-auto mb-2 mb-lg-0">
              {navItems.map((item) => (
                <li className="nav-item" key={item.path}>
                  <Link 
                    className={`nav-link d-flex align-items-center ${location.pathname === item.path ? 'active' : ''}`} 
                    to={item.path}
                    onClick={closeMenu}
                  >
                    <span className="me-1">{item.icon}</span>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          )}
          
          <div className="navbar-nav">
            {token ? (
              <>
                <li className="nav-item">
                  <Link 
                    className="nav-link d-flex align-items-center" 
                    to="/profile"
                    onClick={closeMenu}
                  >
                    <span className="me-1">👤</span>
                    Profile
                  </Link>
                </li>
                <li className="nav-item">
                  <button 
                    className="btn btn-outline-light btn-sm d-flex align-items-center" 
                    onClick={() => {
                      onLogout();
                      closeMenu();
                    }}
                  >
                    <span className="me-1">🚪</span>
                    Logout
                  </button>
                </li>
              </>
            ) : (
              <li className="nav-item">
                <Link 
                  className="nav-link btn btn-outline-light btn-sm d-flex align-items-center" 
                  to="/login"
                  onClick={closeMenu}
                >
                  <span className="me-1">🔑</span>
                  Login
                </Link>
              </li>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;