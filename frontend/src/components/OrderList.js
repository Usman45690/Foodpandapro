import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import LoadingSpinner from './LoadingSpinner';
import ErrorAlert from './ErrorAlert';

const OrderList = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      setLoading(true);
      const response = await axios.get('/orders/api/orders/');
      setOrders(response.data);
      setError(null);
    } catch (err) {
      setError('Failed to fetch orders');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const getStatusBadgeClass = (status) => {
    switch (status) {
      case 'preparing':
        return 'bg-warning';
      case 'delivered':
        return 'bg-success';
      case 'cancelled':
        return 'bg-danger';
      default:
        return 'bg-secondary';
    }
  };

  if (loading) return <LoadingSpinner message="Loading orders..." />;

  if (error) return (
    <div className="container py-5">
      <ErrorAlert 
        title="Orders Error" 
        message={error} 
        onRetry={fetchOrders} 
      />
    </div>
  );

  return (
    <div className="container py-5">
      <div className="row">
        <div className="col-12">
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h2>
              <i className="fas fa-clipboard-list me-2"></i>
              Order Management
            </h2>
            <Link to="/orders/create" className="btn btn-primary">
              <i className="fas fa-plus me-1"></i>
              Create New Order
            </Link>
          </div>
        </div>
      </div>

      {orders.length === 0 ? (
        <div className="card border-0 shadow-sm">
          <div className="card-body text-center py-5">
            <div className="display-1 text-muted mb-3">
              <i className="fas fa-clipboard-list"></i>
            </div>
            <h4 className="mb-3">No orders found</h4>
            <p className="text-muted mb-4">
              Create your first order to get started
            </p>
            <Link to="/orders/create" className="btn btn-primary">
              Create Order
            </Link>
          </div>
        </div>
      ) : (
        <div className="row">
          <div className="col-12">
            <div className="card border-0 shadow-sm">
              <div className="card-body p-0">
                <div className="table-responsive">
                  <table className="table table-hover mb-0">
                    <thead className="table-light">
                      <tr>
                        <th>Order ID</th>
                        <th>Customer</th>
                        <th>Restaurant</th>
                        <th>Total Price</th>
                        <th>Status</th>
                        <th>Created</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {orders.map(order => (
                        <tr key={order.id}>
                          <td>
                            <Link to={`/orders/${order.id}`} className="text-decoration-none">
                              #{order.id}
                            </Link>
                          </td>
                          <td>{order.customer.username}</td>
                          <td>{order.restaurant.name}</td>
                          <td className="fw-bold">${order.total_price}</td>
                          <td>
                            <span className={`badge ${getStatusBadgeClass(order.status)}`}>
                              {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                            </span>
                          </td>
                          <td>{new Date(order.created_at).toLocaleDateString()}</td>
                          <td>
                            <Link to={`/orders/${order.id}`} className="btn btn-outline-primary btn-sm me-1">
                              <i className="fas fa-eye"></i>
                            </Link>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default OrderList;