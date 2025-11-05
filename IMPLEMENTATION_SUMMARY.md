# Django REST API Framework Implementation Summary

This document summarizes the implementation of the Django REST API framework with serializer framework for all tables in the project.

## Project Structure

The project now consists of the following Django apps:

1. **restaurant** - Handles restaurant data
2. **menu** - Handles menu items
3. **order** - Handles orders and order items
4. **cart** - Handles shopping cart functionality
5. **orders** - Original app (kept for compatibility)

## Implemented Features

### 1. REST API Framework
- Full implementation of Django REST Framework for all apps
- Class-based views (ListCreateAPIView, RetrieveUpdateDestroyAPIView)
- Function-based views with @api_view decorator
- Proper serialization of all models

### 2. Serializer Framework
- Custom serializers for each model with proper field handling
- Nested serialization for related objects
- Read-only and write-only fields for foreign key relationships
- Custom create methods for handling foreign key relationships

### 3. Models
- **Restaurant**: Name, description, address, phone, image, timestamps
- **MenuItem**: Name, description, price, availability, restaurant (FK), timestamps
- **Order**: Customer (FK), restaurant (FK), total price, status, timestamps
- **OrderItem**: Order (FK), menu item (FK), quantity
- **Cart**: User (OneToOne), timestamps
- **CartItem**: Cart (FK), menu item (FK), restaurant (FK), quantity, timestamps

### 4. API Endpoints

#### Restaurant API
- `GET /restaurant/api/restaurants/` - List all restaurants
- `POST /restaurant/api/restaurants/` - Create a new restaurant
- `GET /restaurant/api/restaurants/{id}/` - Retrieve a specific restaurant
- `PUT /restaurant/api/restaurants/{id}/` - Update a specific restaurant
- `DELETE /restaurant/api/restaurants/{id}/` - Delete a specific restaurant

#### Menu API
- `GET /menu/api/menu-items/` - List all menu items
- `POST /menu/api/menu-items/` - Create a new menu item
- `GET /menu/api/menu-items/{id}/` - Retrieve a specific menu item
- `PUT /menu/api/menu-items/{id}/` - Update a specific menu item
- `DELETE /menu/api/menu-items/{id}/` - Delete a specific menu item

#### Order API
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

#### Cart API
- `POST /cart/add/` - Add item to cart
- `GET /cart/{user_id}/` - Get user's cart
- `DELETE /cart/remove/{cart_item_id}/` - Remove item from cart
- `PUT /cart/update/{cart_item_id}/` - Update cart item quantity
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

### 5. Admin Interface
- Custom admin panels for all models
- Proper display of related objects
- Search and filter capabilities

### 6. Tests
- Comprehensive unit tests for all API endpoints
- Tests for both GET and POST operations
- Proper test data setup and teardown

### 7. Management Commands
- `populate_restaurants` - Creates sample restaurants
- `populate_menu_items` - Creates sample menu items
- `populate_orders` - Creates sample orders

### 8. Frontend Integration
- React components for all entities
- Beautiful UI with Bootstrap and Font Awesome
- Responsive design for all screen sizes
- Proper API integration with Axios

## Key Technical Features

### 1. Cross-App Relationships
- Proper foreign key relationships between apps
- Restaurant → MenuItem (One-to-Many)
- Restaurant → Order (One-to-Many)
- MenuItem → OrderItem (One-to-Many)
- Order → OrderItem (One-to-Many)
- User → Order (One-to-Many)
- User → Cart (One-to-One)
- Cart → CartItem (One-to-Many)
- MenuItem → CartItem (One-to-Many)
- Restaurant → CartItem (One-to-Many)

### 2. Advanced Serializer Features
- Nested serialization for related objects
- Custom create methods for handling foreign key relationships
- Read-only fields for display purposes
- Write-only fields for creation purposes

### 3. API Design Patterns
- Both class-based and function-based views
- Consistent URL patterns across apps
- Proper HTTP status codes
- Error handling and validation

### 4. Data Population
- Management commands for easy data population
- Sample data for testing and demonstration
- Proper handling of existing data

## How to Use

1. **Run Migrations**:
   ```bash
   python manage.py migrate
   ```

2. **Populate Sample Data**:
   ```bash
   python manage.py populate_restaurants
   python manage.py populate_menu_items
   python manage.py populate_orders
   ```

3. **Run Tests**:
   ```bash
   python manage.py test restaurant menu order
   ```

4. **Start Development Server**:
   ```bash
   python manage.py runserver
   ```

5. **Access API Endpoints**:
   - Restaurant API: http://127.0.0.1:8000/restaurant/api/
   - Menu API: http://127.0.0.1:8000/menu/api/
   - Order API: http://127.0.0.1:8000/order/api/
   - Cart API: http://127.0.0.1:8000/cart/api/

## Technologies Used

- **Backend**: Django 5.2.7, Django REST Framework
- **Frontend**: React 19.2.0, Bootstrap 5.3.8, Font Awesome 7.1.0
- **Database**: SQLite (default, can be changed in settings)
- **Build Tools**: Webpack 5.102.1, Babel