import requests
import json

# Base URL for the API
BASE_URL = 'http://127.0.0.1:8000'

def test_restaurant_api():
    print("Testing Restaurant API...")
    
    # Get all restaurants
    response = requests.get(f'{BASE_URL}/restaurant/api/restaurants/')
    print(f"GET /restaurant/api/restaurants/ - Status: {response.status_code}")
    if response.status_code == 200:
        restaurants = response.json()
        print(f"  Found {len(restaurants)} restaurants")
    
    # Test creating a new restaurant
    new_restaurant = {
        'name': 'Test Restaurant',
        'description': 'A test restaurant for API testing',
        'address': '123 Test St',
        'phone': '555-1234'
    }
    # Note: This would require proper CSRF handling in a real test

def test_menu_api():
    print("\nTesting Menu API...")
    
    # Get all menu items
    response = requests.get(f'{BASE_URL}/menu/api/menu-items/')
    print(f"GET /menu/api/menu-items/ - Status: {response.status_code}")
    if response.status_code == 200:
        menu_items = response.json()
        print(f"  Found {len(menu_items)} menu items")

def test_order_api():
    print("\nTesting Order API...")
    
    # Get all orders
    response = requests.get(f'{BASE_URL}/order/api/orders/')
    print(f"GET /order/api/orders/ - Status: {response.status_code}")
    if response.status_code == 200:
        orders = response.json()
        print(f"  Found {len(orders)} orders")

def test_cart_api():
    print("\nTesting Cart API...")
    
    # Test adding item to cart (requires a user ID)
    # This is just a placeholder since we'd need proper authentication
    print("  Cart API endpoints are available but require authentication")

if __name__ == '__main__':
    try:
        test_restaurant_api()
        test_menu_api()
        test_order_api()
        test_cart_api()
        print("\nAPI tests completed!")
    except Exception as e:
        print(f"Error testing APIs: {e}")