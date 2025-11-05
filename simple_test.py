import urllib.request
import urllib.parse
import json

def test_get_restaurants():
    try:
        # Test GET request
        print("Testing GET /orders/api/v1/restaurants/")
        req = urllib.request.Request('http://127.0.0.1:8000/orders/api/v1/restaurants/')
        response = urllib.request.urlopen(req)
        data = response.read().decode('utf-8')
        print(f"Status Code: {response.getcode()}")
        print(f"Response: {data}")
        print()
    except Exception as e:
        print(f"Error: {e}")
        print()

def test_post_restaurant():
    try:
        # Test POST request
        print("Testing POST /orders/api/v1/restaurants/")
        data = urllib.parse.urlencode({
            'name': 'New Test Restaurant',
            'description': 'Another test restaurant',
            'address': '456 New Test Street',
            'phone': '555-5678'
        }).encode('utf-8')
        
        req = urllib.request.Request(
            'http://127.0.0.1:8000/orders/api/v1/restaurants/',
            data=data,
            headers={'Content-Type': 'application/x-www-form-urlencoded'}
        )
        response = urllib.request.urlopen(req)
        result = response.read().decode('utf-8')
        print(f"Status Code: {response.getcode()}")
        print(f"Response: {result}")
        print()
    except Exception as e:
        print(f"Error: {e}")
        print()

def test_get_menu_items():
    try:
        # Test GET menu items
        print("Testing GET /orders/api/v1/menu-items/")
        req = urllib.request.Request('http://127.0.0.1:8000/orders/api/v1/menu-items/')
        response = urllib.request.urlopen(req)
        data = response.read().decode('utf-8')
        print(f"Status Code: {response.getcode()}")
        print(f"Response: {data}")
        print()
    except Exception as e:
        print(f"Error: {e}")
        print()

def test_get_orders():
    try:
        # Test GET orders
        print("Testing GET /orders/api/v1/orders/")
        req = urllib.request.Request('http://127.0.0.1:8000/orders/api/v1/orders/')
        response = urllib.request.urlopen(req)
        data = response.read().decode('utf-8')
        print(f"Status Code: {response.getcode()}")
        print(f"Response: {data}")
        print()
    except Exception as e:
        print(f"Error: {e}")
        print()

if __name__ == "__main__":
    test_get_restaurants()
    test_post_restaurant()
    test_get_menu_items()
    test_get_orders()