# FoodOrder Pro - Restaurant Order Management System

A comprehensive Django-based restaurant order management system with JWT authentication, RESTful APIs, and a React frontend.

## Features

- **User Authentication**: JWT-based authentication with access and refresh tokens
- **Restaurant Management**: Create, read, update, and delete restaurants
- **Menu Management**: Manage menu items for each restaurant
- **Order Management**: Create and track orders with status updates
- **Shopping Cart**: Add items to cart before placing orders
- **RESTful APIs**: Comprehensive API endpoints for all features
- **React Frontend**: Modern, responsive user interface
- **Admin Dashboard**: Django admin interface for data management

## Tech Stack

- **Backend**: Django 5.2, Django REST Framework, SimpleJWT
- **Frontend**: React, Bootstrap 5, Font Awesome
- **Database**: SQLite (default, can be configured for other databases)
- **Authentication**: JWT (JSON Web Tokens)

## Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd foodorder-pro
   ```

2. Create a virtual environment:
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   ```

3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```

4. Run database migrations:
   ```bash
   python manage.py migrate
   ```

5. Create a superuser (optional):
   ```bash
   python manage.py createsuperuser
   ```

6. Install frontend dependencies:
   ```bash
   npm install
   ```

7. Build the frontend:
   ```bash
   npm run build
   ```

## Running the Application

1. Start the Django development server:
   ```bash
   python manage.py runserver
   ```

2. In a separate terminal, start the frontend development server:
   ```bash
   npm start
   ```

3. Visit `http://localhost:8000` in your browser

## API Documentation

For detailed API documentation, see [API_DOCUMENTATION.md](API_DOCUMENTATION.md)

## Project Structure

```
foodorder-pro/
├── cart/              # Shopping cart functionality
├── frontend/          # React frontend application
├── menu/              # Menu items management
├── order/             # Order processing
├── orders/            # Orders app (legacy)
├── restaurant/        # Restaurant management
├── order_project/     # Django project settings
├── manage.py          # Django management script
├── requirements.txt   # Python dependencies
└── README.md          # This file
```

## Authentication

The application uses JWT tokens for authentication:

1. Obtain tokens by sending a POST request to `/api/token/` with username and password
2. Use the access token in the Authorization header for protected endpoints
3. Refresh the access token using the refresh token when it expires

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Author

[Your Name]