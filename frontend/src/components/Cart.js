import React, { useState, useEffect } from 'react';
import api from './api';
import LoadingSpinner from './LoadingSpinner';
import ErrorAlert from './ErrorAlert';
import Header from './Header';

const Cart = ({ userId }) => {
  const [cart, setCart] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchCart();
  }, [userId]);

  const fetchCart = async () => {
    try {
      setLoading(true);
      const response = await api.get(`/cart/${userId}/`);
      setCart(response.data);
      setError(null);
    } catch (err) {
      setError('Failed to fetch cart');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const addToCart = async (menuItemId, restaurantId, quantity = 1) => {
    try {
      await api.post('/cart/add/', {
        user_id: userId,
        menu_item_id: menuItemId,
        restaurant_id: restaurantId,
        quantity: quantity
      });
      fetchCart(); // Refresh cart after adding item
    } catch (err) {
      setError('Failed to add item to cart');
      console.error(err);
    }
  };

  const removeFromCart = async (cartItemId) => {
    try {
      await api.delete(`/cart/remove/${cartItemId}/`);
      fetchCart(); // Refresh cart after removing item
    } catch (err) {
      setError('Failed to remove item from cart');
      console.error(err);
    }
  };

  const updateCartItem = async (cartItemId, quantity) => {
    try {
      await api.put(`/cart/update/${cartItemId}/`, {
        quantity: quantity
      });
      fetchCart(); // Refresh cart after updating item
    } catch (err) {
      setError('Failed to update cart item');
      console.error(err);
    }
  };

  if (loading) return <LoadingSpinner message="Loading your cart..." />;

  if (error) return (
    <div className="container py-5">
      <ErrorAlert 
        title="Cart Error" 
        message={error} 
        onRetry={fetchCart} 
      />
    </div>
  );

  if (!cart) return (
    <div className="container py-5">
      <div className="alert alert-info" role="alert">
        No cart found
      </div>
    </div>
  );

  return (
    <div className="container py-5">
      <Header 
        title="Your Shopping Cart" 
        subtitle={`You have ${cart.total_items} items in your cart`}
        icon="🛒"
      />
      
      <div className="row">
        <div className="col-lg-8">
          {cart.items.length === 0 ? (
            <div className="card border-0 shadow-sm">
              <div className="card-body text-center py-5">
                <div className="display-1 text-muted mb-3">
                  <i className="fas fa-shopping-cart"></i>
                </div>
                <h4 className="mb-3">Your cart is empty</h4>
                <p className="text-muted mb-4">
                  Add delicious items to your cart and they will appear here
                </p>
                <a href="/menu-items" className="btn btn-primary">
                  Browse Menu Items
                </a>
              </div>
            </div>
          ) : (
            <div className="card border-0 shadow-sm">
              <div className="card-body p-0">
                <ul className="list-group list-group-flush">
                  {cart.items.map(item => (
                    <li key={item.id} className="list-group-item">
                      <div className="row align-items-center">
                        <div className="col-md-6">
                          <h5 className="mb-1">{item.menu_item.name}</h5>
                          <p className="mb-1 text-muted">
                            <i className="fas fa-store me-1"></i>
                            {item.restaurant.name}
                          </p>
                          <p className="mb-0 text-success fw-bold">
                            ${item.menu_item.price}
                          </p>
                        </div>
                        <div className="col-md-3">
                          <div className="input-group">
                            <button 
                              className="btn btn-outline-secondary" 
                              type="button"
                              onClick={() => updateCartItem(item.id, Math.max(1, item.quantity - 1))}
                            >
                              <i className="fas fa-minus"></i>
                            </button>
                            <input 
                              type="number" 
                              className="form-control text-center" 
                              value={item.quantity}
                              min="1"
                              onChange={(e) => updateCartItem(item.id, parseInt(e.target.value) || 1)}
                            />
                            <button 
                              className="btn btn-outline-secondary" 
                              type="button"
                              onClick={() => updateCartItem(item.id, item.quantity + 1)}
                            >
                              <i className="fas fa-plus"></i>
                            </button>
                          </div>
                        </div>
                        <div className="col-md-3 text-md-end">
                          <p className="mb-2 fw-bold">
                            ${item.total_price}
                          </p>
                          <button 
                            className="btn btn-outline-danger btn-sm"
                            onClick={() => removeFromCart(item.id)}
                          >
                            <i className="fas fa-trash me-1"></i>
                            Remove
                          </button>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>

        {cart.items.length > 0 && (
          <div className="col-lg-4">
            <div className="card border-0 shadow-sm">
              <div className="card-header bg-primary text-white">
                <h5 className="mb-0">
                  <i className="fas fa-receipt me-2"></i>
                  Order Summary
                </h5>
              </div>
              <div className="card-body">
                <div className="d-flex justify-content-between mb-2">
                  <span>Subtotal ({cart.total_items} items)</span>
                  <span className="fw-bold">${cart.total_price}</span>
                </div>
                <div className="d-flex justify-content-between mb-2">
                  <span>Delivery Fee</span>
                  <span className="fw-bold">$2.99</span>
                </div>
                <div className="d-flex justify-content-between mb-3">
                  <span>Tax</span>
                  <span className="fw-bold">$1.50</span>
                </div>
                <hr />
                <div className="d-flex justify-content-between mb-4">
                  <span className="fs-5 fw-bold">Total</span>
                  <span className="fs-5 fw-bold text-primary">
                    ${(parseFloat(cart.total_price) + 2.99 + 1.50).toFixed(2)}
                  </span>
                </div>
                <button className="btn btn-primary w-100 btn-lg">
                  <i className="fas fa-credit-card me-2"></i>
                  Proceed to Checkout
                </button>
                <button className="btn btn-outline-primary w-100 mt-2">
                  <i className="fas fa-plus-circle me-2"></i>
                  Add More Items
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Cart;