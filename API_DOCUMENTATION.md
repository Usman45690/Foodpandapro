# Django REST API Framework Implementation

This document provides documentation for the REST API endpoints implemented in the Django application.

## Table of Contents
1. [Restaurant API](#restaurant-api)
2. [Menu API](#menu-api)
3. [Order API](#order-api)
4. [Cart API](#cart-api)

## Restaurant API

### Endpoints

#### Class-based Views
- `GET /restaurant/api/restaurants/` - List all restaurants
- `POST /restaurant/api/restaurants/` - Create a new restaurant
- `GET /restaurant/api/restaurants/{id}/` - Retrieve a specific restaurant
- `PUT /restaurant/api/restaurants/{id}/` - Update a specific restaurant
- `DELETE /restaurant/api/restaurants/{id}/` - Delete a specific restaurant

#### Function-based Views
- `GET /restaurant/api/v1/restaurants/` - List all restaurants
- `POST /restaurant/api/v1/restaurants/` - Create a new restaurant
- `GET /restaurant/api/v1/restaurants/{id}/` - Retrieve a specific restaurant
- `PUT /restaurant/api/v1/restaurants/{id}/` - Update a specific restaurant
- `DELETE /restaurant/api/v1/restaurants/{id}/` - Delete a specific restaurant

### Restaurant Fields
- `id` (integer) - Unique identifier
- `name` (string) - Restaurant name
- `description` (string) - Restaurant description
- `address` (string) - Restaurant address
- `phone` (string) - Restaurant phone number
- `image` (string) - URL to restaurant image (optional)
- `created_at` (datetime) - Creation timestamp
- `updated_at` (datetime) - Last update timestamp

## Menu API

### Endpoints

#### Class-based Views
- `GET /menu/api/menu-items/` - List all menu items
- `POST /menu/api/menu-items/` - Create a new menu item
- `GET /menu/api/menu-items/{id}/` - Retrieve a specific menu item
- `PUT /menu/api/menu-items/{id}/` - Update a specific menu item
- `DELETE /menu/api/menu-items/{id}/` - Delete a specific menu item

#### Function-based Views
- `GET /menu/api/v1/menu-items/` - List all menu items
- `POST /menu/api/v1/menu-items/` - Create a new menu item
- `GET /menu/api/v1/menu-items/{id}/` - Retrieve a specific menu item
- `PUT /menu/api/v1/menu-items/{id}/` - Update a specific menu item
- `DELETE /menu/api/v1/menu-items/{id}/` - Delete a specific menu item

### Menu Item Fields
- `id` (integer) - Unique identifier
- `name` (string) - Menu item name
- `description` (string) - Menu item description
- `price` (decimal) - Menu item price
- `is_available` (boolean) - Availability status
- `restaurant_id` (integer) - Foreign key to Restaurant
- `created_at` (datetime) - Creation timestamp
- `updated_at` (datetime) - Last update timestamp

## Order API

### Endpoints

#### Class-based Views
- `GET /order/api/orders/` - List all orders
- `POST /order/api/orders/` - Create a new order
- `GET /order/api/orders/{id}/` - Retrieve a specific order
- `PUT /order/api/orders/{id}/` - Update a specific order
- `DELETE /order/api/orders/{id}/` - Delete a specific order
- `GET /order/api/order-items/` - List all order items
- `POST /order/api/order-items/` - Create a new order item
- `GET /order/api/order-items/{id}/` - Retrieve a specific order item
- `PUT /order/api/order-items/{id}/` - Update a specific order item
- `DELETE /order/api/order-items/{id}/` - Delete a specific order item

#### Function-based Views
- `GET /order/api/v1/orders/` - List all orders
- `POST /order/api/v1/orders/` - Create a new order
- `GET /order/api/v1/orders/{id}/` - Retrieve a specific order
- `PUT /order/api/v1/orders/{id}/` - Update a specific order
- `DELETE /order/api/v1/orders/{id}/` - Delete a specific order
- `GET /order/api/v1/order-items/` - List all order items
- `POST /order/api/v1/order-items/` - Create a new order item
- `GET /order/api/v1/order-items/{id}/` - Retrieve a specific order item
- `PUT /order/api/v1/order-items/{id}/` - Update a specific order item
- `DELETE /order/api/v1/order-items/{id}/` - Delete a specific order item

### Order Fields
- `id` (integer) - Unique identifier
- `customer_id` (integer) - Foreign key to User
- `restaurant_id` (integer) - Foreign key to Restaurant
- `total_price` (decimal) - Total order price
- `status` (string) - Order status (preparing, delivered, cancelled)
- `created_at` (datetime) - Creation timestamp
- `updated_at` (datetime) - Last update timestamp

### Order Item Fields
- `id` (integer) - Unique identifier
- `order_id` (integer) - Foreign key to Order
- `menu_item_id` (integer) - Foreign key to MenuItem
- `quantity` (integer) - Quantity of items

## Cart API

### Endpoints

#### Custom API Views
- `POST /cart/add/` - Add item to cart
- `GET /cart/{user_id}/` - Get user's cart
- `DELETE /cart/remove/{cart_item_id}/` - Remove item from cart
- `PUT /cart/update/{cart_item_id}/` - Update cart item quantity

#### REST API Views
- `GET /cart/api/carts/` - List all carts
- `POST /cart/api/carts/` - Create a new cart
- `GET /cart/api/carts/{id}/` - Retrieve a specific cart
- `PUT /cart/api/carts/{id}/` - Update a specific cart
- `DELETE /cart/api/carts/{id}/` - Delete a specific cart
- `GET /cart/api/cart-items/` - List all cart items
- `POST /cart/api/cart-items/` - Create a new cart item
- `GET /cart/api/cart-items/{id}/` - Retrieve a specific cart item
- `PUT /cart/api/cart-items/{id}/` - Update a specific cart item
- `DELETE /cart/api/cart-items/{id}/` - Delete a specific cart item
- `POST /cart/api/add/` - Add item to cart (REST API version)

### Cart Fields
- `id` (integer) - Unique identifier
- `user_id` (integer) - Foreign key to User
- `created_at` (datetime) - Creation timestamp
- `updated_at` (datetime) - Last update timestamp

### Cart Item Fields
- `id` (integer) - Unique identifier
- `cart_id` (integer) - Foreign key to Cart
- `menu_item_id` (integer) - Foreign key to MenuItem
- `restaurant_id` (integer) - Foreign key to Restaurant
- `quantity` (integer) - Quantity of items
- `created_at` (datetime) - Creation timestamp
- `updated_at` (datetime) - Last update timestamp

## Usage Examples

### Creating a Restaurant
```bash
curl -X POST http://127.0.0.1:8000/restaurant/api/restaurants/ \
  -d "name=My Restaurant" \
  -d "description=A great restaurant" \
  -d "address=123 Main St" \
  -d "phone=555-1234"
```

### Creating a Menu Item
```bash
curl -X POST http://127.0.0.1:8000/menu/api/menu-items/ \
  -d "name=Burger" \
  -d "description=Delicious burger" \
  -d "price=9.99" \
  -d "restaurant_id=1"
```

### Creating an Order
```bash
curl -X POST http://127.0.0.1:8000/order/api/orders/ \
  -d "customer_id=1" \
  -d "restaurant_id=1" \
  -d "total_price=19.98" \
  -d "status=preparing"
```

### Adding Item to Cart
```bash
curl -X POST http://127.0.0.1:8000/cart/add/ \
  -H "Content-Type: application/json" \
  -d '{"user_id": 1, "menu_item_id": 1, "restaurant_id": 1, "quantity": 2}'
```