import React, { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import axios from 'axios';

const OrderDetail = () => {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchOrder();
  }, [id]);

  const fetchOrder = async () => {
    try {
      const response = await axios.get(`/orders/api/orders/${id}/`);
      setOrder(response.data);
      setLoading(false);
    } catch (err) {
      setError('Failed to fetch order: ' + err.message);
      setLoading(false);
    }
  };

  const getStatusBadgeClass = (status) => {
    switch (status) {
      case 'preparing': return 'bg-warning';
      case 'delivered': return 'bg-success';
      case 'cancelled': return 'bg-danger';
      default: return 'bg-secondary';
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
        <button className="btn btn-primary" onClick={fetchOrder}>Retry</button>
      </div>
    );
  }

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1>Order #{order.id}</h1>
        <Link to="/orders" className="btn btn-secondary">Back to Orders</Link>
      </div>

      <div className="row">
        <div className="col-md-6">
          <div className="card">
            <div className="card-header">
              <h5>Order Information</h5>
            </div>
            <div className="card-body">
              <p><strong>Customer:</strong> {order.customer.username}</p>
              <p><strong>Restaurant:</strong> {order.restaurant.name}</p>
              <p><strong>Order Date:</strong> {new Date(order.created_at).toLocaleString()}</p>
              <p><strong>Last Updated:</strong> {new Date(order.updated_at).toLocaleString()}</p>
              <p><strong>Total Price:</strong> ${parseFloat(order.total_price).toFixed(2)}</p>
              <p><strong>Status:</strong> 
                <span className={`badge ${getStatusBadgeClass(order.status)} ms-2`}>
                  {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                </span>
              </p>
            </div>
          </div>
        </div>
        
        <div className="col-md-6">
          <div className="card">
            <div className="card-header">
              <h5>Order Items</h5>
            </div>
            <div className="card-body">
              {order.items && order.items.length > 0 ? (
                <div className="table-responsive">
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Item</th>
                        <th>Quantity</th>
                        <th>Price</th>
                        <th>Total</th>
                      </tr>
                    </thead>
                    <tbody>
                      {order.items.map(item => (
                        <tr key={item.id}>
                          <td>{item.menu_item.name}</td>
                          <td>{item.quantity}</td>
                          <td>${parseFloat(item.menu_item.price).toFixed(2)}</td>
                          <td>${(item.quantity * parseFloat(item.menu_item.price)).toFixed(2)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <p>No items in this order.</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderDetail;