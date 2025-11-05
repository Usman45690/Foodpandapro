import requests
import json

# Base URL for the API
BASE_URL = 'http://127.0.0.1:8000'

def test_jwt_authentication():
    print("Testing JWT Authentication...")
    
    # Step 1: Obtain JWT token
    print("\n1. Obtaining JWT token...")
    token_url = f'{BASE_URL}/api/token/'
    login_data = {
        'username': 'testuser',
        'password': 'testpass123'
    }
    
    try:
        response = requests.post(token_url, json=login_data)
        if response.status_code == 200:
            tokens = response.json()
            access_token = tokens.get('access')
            refresh_token = tokens.get('refresh')
            print(f"   ✓ Access token obtained: {access_token[:20]}...")
            print(f"   ✓ Refresh token obtained: {refresh_token[:20]}...")
        else:
            print(f"   ✗ Failed to obtain token: {response.status_code}")
            print(f"   Error: {response.json()}")
            return None, None
    except Exception as e:
        print(f"   ✗ Error obtaining token: {e}")
        return None, None
    
    return access_token, refresh_token

def test_protected_endpoints(access_token):
    print("\n2. Testing protected endpoints...")
    headers = {
        'Authorization': f'Bearer {access_token}'
    }
    
    # Test restaurant API
    print("   Testing Restaurant API...")
    try:
        response = requests.get(f'{BASE_URL}/restaurant/api/restaurants/', headers=headers)
        print(f"   ✓ Restaurant API access: {response.status_code}")
    except Exception as e:
        print(f"   ✗ Error accessing Restaurant API: {e}")
    
    # Test menu API
    print("   Testing Menu API...")
    try:
        response = requests.get(f'{BASE_URL}/menu/api/menu-items/', headers=headers)
        print(f"   ✓ Menu API access: {response.status_code}")
    except Exception as e:
        print(f"   ✗ Error accessing Menu API: {e}")
    
    # Test order API
    print("   Testing Order API...")
    try:
        response = requests.get(f'{BASE_URL}/order/api/orders/', headers=headers)
        print(f"   ✓ Order API access: {response.status_code}")
    except Exception as e:
        print(f"   ✗ Error accessing Order API: {e}")

def test_token_refresh(refresh_token):
    print("\n3. Testing token refresh...")
    refresh_url = f'{BASE_URL}/api/token/refresh/'
    refresh_data = {
        'refresh': refresh_token
    }
    
    try:
        response = requests.post(refresh_url, json=refresh_data)
        if response.status_code == 200:
            new_tokens = response.json()
            new_access_token = new_tokens.get('access')
            print(f"   ✓ Token refreshed successfully: {new_access_token[:20]}...")
            return new_access_token
        else:
            print(f"   ✗ Failed to refresh token: {response.status_code}")
            print(f"   Error: {response.json()}")
    except Exception as e:
        print(f"   ✗ Error refreshing token: {e}")
    
    return None

def test_token_verification(access_token):
    print("\n4. Testing token verification...")
    verify_url = f'{BASE_URL}/api/token/verify/'
    verify_data = {
        'token': access_token
    }
    
    try:
        response = requests.post(verify_url, json=verify_data)
        if response.status_code == 200:
            print("   ✓ Token verification successful")
        else:
            print(f"   ✗ Token verification failed: {response.status_code}")
            print(f"   Error: {response.json()}")
    except Exception as e:
        print(f"   ✗ Error verifying token: {e}")

def main():
    print("=== JWT Authentication Test ===")
    
    # Start Django server (this would be done manually in practice)
    print("Make sure the Django server is running at http://127.0.0.1:8000")
    input("Press Enter to continue with the test...")
    
    # Test JWT authentication
    access_token, refresh_token = test_jwt_authentication()
    
    if access_token and refresh_token:
        # Test protected endpoints
        test_protected_endpoints(access_token)
        
        # Test token refresh
        new_access_token = test_token_refresh(refresh_token)
        
        # Test token verification
        test_token_verification(access_token)
        
        if new_access_token:
            print("\n5. Testing with refreshed token...")
            test_protected_endpoints(new_access_token)
    
    print("\n=== Test Completed ===")

if __name__ == '__main__':
    main()