import requests
import json

# Test the restaurants API
def test_restaurants_api():
    # Test GET request
    print("Testing GET /orders/api/v1/restaurants/")
    response = requests.get('http://127.0.0.1:8000/orders/api/v1/restaurants/')
    print(f"Status Code: {response.status_code}")
    try:
        print(f"Response: {response.json()}")
    except:
        print(f"Response Text: {response.text}")
    print()

    # Test POST request
    print("Testing POST /orders/api/v1/restaurants/")
    new_restaurant = {
        "name": "Test Restaurant",
        "description": "A test restaurant",
        "address": "123 Test Street",
        "phone": "555-1234"
    }
    response = requests.post(
        'http://127.0.0.1:8000/orders/api/v1/restaurants/',
        data=new_restaurant
    )
    print(f"Status Code: {response.status_code}")
    try:
        print(f"Response: {response.json()}")
    except:
        print(f"Response Text: {response.text}")
    print()

if __name__ == "__main__":
    test_restaurants_api()