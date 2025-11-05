import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navigation from './components/Navigation';
import Home from './components/Home';
import Dashboard from './components/Dashboard';
import OrderList from './components/OrderList';
import OrderDetail from './components/OrderDetail';
import CreateOrder from './components/CreateOrder';
import RestaurantList from './components/RestaurantList';
import RestaurantDetail from './components/RestaurantDetail';
import MenuItemList from './components/MenuItemList';
import MenuItemDetail from './components/MenuItemDetail';
import Cart from './components/Cart';
import Login from './components/Login';
import Register from './components/Register';
import UserProfile from './components/UserProfile';
import TokenInfo from './components/TokenInfo';
import NotFound from './components/NotFound';
import { getAccessToken, getRefreshToken } from './components/api';
import './components/CustomStyles.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import '@fortawesome/fontawesome-free/css/all.min.css';

function App() {
  const [token, setToken] = useState(getAccessToken() || null);
  const [refreshToken, setRefreshToken] = useState(getRefreshToken() || null);
  const [userId, setUserId] = useState(1); // For demo purposes

  const handleSetToken = (accessToken, refreshToken) => {
    setToken(accessToken);
    setRefreshToken(refreshToken);
  };

  const handleLogout = () => {
    setToken(null);
    setRefreshToken(null);
    setUserId(null);
    localStorage.removeItem('access_token');
    localStorage.removeItem('refresh_token');
  };

  return (
    <Router>
      <div className="App">
        <Navigation token={token} onLogout={handleLogout} />
        <div className="container-fluid">
          {!token ? (
            <Routes>
              <Route path="/login" element={<Login setToken={handleSetToken} />} />
              <Route path="/register" element={<Register setToken={handleSetToken} />} />
              <Route path="*" element={<Login setToken={handleSetToken} />} />
            </Routes>
          ) : (
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/profile" element={<UserProfile token={token} onLogout={handleLogout} />} />
              <Route path="/orders" element={<OrderList />} />
              <Route path="/orders/:id" element={<OrderDetail />} />
              <Route path="/orders/create" element={<CreateOrder />} />
              <Route path="/restaurants" element={<RestaurantList />} />
              <Route path="/restaurants/:id" element={<RestaurantDetail />} />
              <Route path="/menu-items" element={<MenuItemList />} />
              <Route path="/menu-items/:id" element={<MenuItemDetail />} />
              <Route path="/cart" element={<Cart userId={userId} />} />
              <Route path="/token-info" element={<TokenInfo />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          )}
        </div>
        <footer className="bg-dark text-light py-4 mt-5">
          <div className="container">
            <div className="row">
              <div className="col-md-6">
                <h5>FoodOrder Pro</h5>
                <p className="text-muted">
                  Advanced restaurant order management system
                </p>
              </div>
              <div className="col-md-6 text-md-end">
                <p className="mb-0">&copy; 2025 FoodOrder Pro. All rights reserved.</p>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </Router>
  );
}

export default App;