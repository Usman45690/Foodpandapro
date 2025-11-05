# Shopping Cart App

This Django app provides shopping cart functionality for the order management system.

## Models

### Cart
Represents a user's shopping cart.

Fields:
- `user`: OneToOne relationship with Django User model
- `created_at`: DateTime when the cart was created
- `updated_at`: DateTime when the cart was last updated

### CartItem
Represents an item in a user's shopping cart.

Fields:
- `cart`: ForeignKey to Cart model
- `menu_item`: ForeignKey to MenuItem model
- `restaurant`: ForeignKey to Restaurant model
- `quantity`: Positive integer quantity of the item
- `created_at`: DateTime when the item was added to cart
- `updated_at`: DateTime when the item was last updated

## API Endpoints

### Custom API Views

- `POST /cart/add/` - Add item to cart
  - Request body: `{ "user_id": 1, "menu_item_id": 1, "restaurant_id": 1, "quantity": 2 }`
  
- `GET /cart/<user_id>/` - Get user's cart
- `DELETE /cart/remove/<cart_item_id>/` - Remove item from cart
- `PUT /cart/update/<cart_item_id>/` - Update cart item quantity

### REST API Views

- `GET /cart/api/carts/` - List all carts
- `POST /cart/api/carts/` - Create a new cart
- `GET /cart/api/carts/<id>/` - Retrieve a specific cart
- `PUT /cart/api/carts/<id>/` - Update a specific cart
- `DELETE /cart/api/carts/<id>/` - Delete a specific cart

- `GET /cart/api/cart-items/` - List all cart items
- `POST /cart/api/cart-items/` - Create a new cart item
- `GET /cart/api/cart-items/<id>/` - Retrieve a specific cart item
- `PUT /cart/api/cart-items/<id>/` - Update a specific cart item
- `DELETE /cart/api/cart-items/<id>/` - Delete a specific cart item

- `POST /cart/api/add/` - Add item to cart (REST API version)

## Usage

1. Add items to cart using the add API
2. Retrieve cart contents using the get API
3. Update item quantities using the update API
4. Remove items using the remove API

## Admin Interface

The cart app includes an admin interface for managing carts and cart items:
- View and edit carts
- View and edit cart items
- See total prices and item counts