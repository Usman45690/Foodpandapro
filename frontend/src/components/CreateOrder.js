import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';

const CreateOrder = () => {
  const navigate = useNavigate();
  const [orderItems, setOrderItems] = useState([
    { id: Date.now(), menuItem: '', quantity: 1 }
  ]);
  const [restaurants, setRestaurants] = useState([]);
  const [menuItems, setMenuItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [restaurantsRes, menuItemsRes] = await Promise.all([
        axios.get('/orders/api/restaurants/'),
        axios.get('/orders/api/menu-items/')
      ]);
      
      setRestaurants(restaurantsRes.data);
      setMenuItems(menuItemsRes.data);
      setLoading(false);
    } catch (err) {
      setError('Failed to fetch data: ' + err.message);
      setLoading(false);
    }
  };

  const addOrderItem = () => {
    setOrderItems([
      ...orderItems,
      { id: Date.now(), menuItem: '', quantity: 1 }
    ]);
  };

  const removeOrderItem = (id) => {
    if (orderItems.length > 1) {
      setOrderItems(orderItems.filter(item => item.id !== id));
    }
  };

  const updateOrderItem = (id, field, value) => {
    setOrderItems(orderItems.map(item => 
      item.id === id ? { ...item, [field]: value } : item
    ));
  };

  const calculateTotal = () => {
    return orderItems.reduce((total, item) => {
      const menuItem = menuItems.find(mi => mi.id === parseInt(item.menuItem));
      return total + (menuItem ? parseFloat(menuItem.price) * item.quantity : 0);
    }, 0);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    
    try {
      const formData = new FormData(e.target);
      const customer = formData.get('customer');
      const restaurant = formData.get('restaurant');
      const status = formData.get('status');
      
      // Prepare items data
      const items = orderItems
        .filter(item => item.menuItem && item.quantity > 0)
        .map(item => ({
          menu_item: parseInt(item.menuItem),
          quantity: item.quantity
        }));
      
      const orderData = {
        customer: parseInt(customer),
        restaurant: parseInt(restaurant),
        status: status,
        items: items
      };
      
      await axios.post('/orders/api/orders/create/', orderData);
      navigate('/orders');
    } catch (err) {
      setError('Failed to create order: ' + (err.response?.data?.error || err.message));
      setSubmitting(false);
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

  if (error && !submitting) {
    return (
      <div className="alert alert-danger">
        <h4>Error</h4>
        <p>{error}</p>
        <button className="btn btn-primary" onClick={fetchData}>Retry</button>
      </div>
    );
  }

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1>Create New Order</h1>
        <Link to="/orders" className="btn btn-secondary">Back to Orders</Link>
      </div>

      <div className="card">
        <div className="card-body">
          <form onSubmit={handleSubmit}>
            {error && (
              <div className="alert alert-danger">
                <p>{error}</p>
              </div>
            )}
            
            <div className="mb-3">
              <label htmlFor="customer" className="form-label">Customer</label>
              <select className="form-select" id="customer" name="customer" required>
                <option value="">Select a customer</option>
                <option value="1">John Doe</option>
                <option value="2">Jane Smith</option>
              </select>
            </div>
            
            <div className="mb-3">
              <label htmlFor="restaurant" className="form-label">Restaurant</label>
              <select className="form-select" id="restaurant" name="restaurant" required>
                <option value="">Select a restaurant</option>
                {restaurants.map(restaurant => (
                  <option key={restaurant.id} value={restaurant.id}>
                    {restaurant.name}
                  </option>
                ))}
              </select>
            </div>
            
            <div className="mb-3">
              <label htmlFor="status" className="form-label">Status</label>
              <select className="form-select" id="status" name="status" defaultValue="preparing">
                <option value="preparing">Preparing</option>
                <option value="delivered">Delivered</option>
                <option value="cancelled">Cancelled</option>
              </select>
            </div>
            
            <div className="mb-3">
              <label className="form-label">Order Items</label>
              {orderItems.map((item, index) => (
                <div className="row mb-2" key={item.id}>
                  <div className="col-md-6">
                    <select 
                      className="form-select"
                      value={item.menuItem}
                      onChange={(e) => updateOrderItem(item.id, 'menuItem', e.target.value)}
                    >
                      <option value="">Select a menu item</option>
                      {menuItems.map(menuItem => (
                        <option key={menuItem.id} value={menuItem.id}>
                          {menuItem.name} - ${parseFloat(menuItem.price).toFixed(2)}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="col-md-4">
                    <input 
                      type="number" 
                      className="form-control" 
                      placeholder="Quantity" 
                      min="1" 
                      value={item.quantity}
                      onChange={(e) => updateOrderItem(item.id, 'quantity', parseInt(e.target.value) || 1)}
                    />
                  </div>
                  <div className="col-md-2">
                    <button 
                      type="button" 
                      className="btn btn-danger"
                      onClick={() => removeOrderItem(item.id)}
                      disabled={orderItems.length <= 1}
                    >
                      <i className="fas fa-minus"></i>
                    </button>
                  </div>
                </div>
              ))}
              <button 
                type="button" 
                className="btn btn-success" 
                onClick={addOrderItem}
              >
                <i className="fas fa-plus"></i> Add Item
              </button>
            </div>
            
            <div className="mb-3">
              <label htmlFor="total_price" className="form-label">Total Price</label>
              <input 
                type="number" 
                className="form-control" 
                id="total_price" 
                step="0.01" 
                min="0" 
                value={calculateTotal().toFixed(2)}
                readOnly
              />
            </div>
            
            <button 
              type="submit" 
              className="btn btn-primary" 
              disabled={submitting}
            >
              {submitting ? (
                <>
                  <span className="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>
                  Creating...
                </>
              ) : (
                'Create Order'
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default CreateOrder;