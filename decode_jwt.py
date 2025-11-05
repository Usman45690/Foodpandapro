import base64
import json
import hmac
import hashlib
from urllib.parse import urlparse

def decode_jwt_payload(token):
    """
    Decode the payload part of a JWT token without verification
    """
    try:
        # Split the token into its parts
        header, payload, signature = token.split('.')
        
        # Add padding if necessary
        payload += '=' * (4 - len(payload) % 4)
        
        # Decode the payload
        decoded_payload = base64.urlsafe_b64decode(payload)
        payload_data = json.loads(decoded_payload)
        
        return payload_data
    except Exception as e:
        print(f"Error decoding payload: {e}")
        return None

def decode_jwt_header(token):
    """
    Decode the header part of a JWT token
    """
    try:
        # Split the token into its parts
        header, payload, signature = token.split('.')
        
        # Add padding if necessary
        header += '=' * (4 - len(header) % 4)
        
        # Decode the header
        decoded_header = base64.urlsafe_b64decode(header)
        header_data = json.loads(decoded_header)
        
        return header_data
    except Exception as e:
        print(f"Error decoding header: {e}")
        return None

def verify_jwt_signature(token, secret_key):
    """
    Verify the signature of a JWT token (simplified version)
    """
    try:
        # Split the token into its parts
        header, payload, signature = token.split('.')
        
        # Create the signature input
        signature_input = f"{header}.{payload}"
        
        # Add padding if necessary
        signature += '=' * (4 - len(signature) % 4)
        
        # Decode the signature
        decoded_signature = base64.urlsafe_b64decode(signature)
        
        # Create expected signature
        expected_signature = hmac.new(
            secret_key.encode(),
            signature_input.encode(),
            hashlib.sha256
        ).digest()
        
        # Compare signatures
        return hmac.compare_digest(decoded_signature, expected_signature)
    except Exception as e:
        print(f"Error verifying signature: {e}")
        return False

def analyze_jwt_token(token):
    """
    Analyze a JWT token by decoding its parts
    """
    print("=== JWT Token Analysis ===")
    print(f"Token: {token[:30]}...\n")
    
    # Decode header
    header = decode_jwt_header(token)
    if header:
        print("Header:")
        for key, value in header.items():
            print(f"  {key}: {value}")
        print()
    
    # Decode payload
    payload = decode_jwt_payload(token)
    if payload:
        print("Payload:")
        for key, value in payload.items():
            print(f"  {key}: {value}")
        print()
    
    return header, payload

if __name__ == "__main__":
    # Example usage
    # You would replace this with an actual token from your application
    sample_token = "eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJ0b2tlbl90eXBlIjoiYWNjZXNzIiwiZXhwIjoxNzYyMzUxMjg1LCJpYXQiOjE3NjIzNDc2ODUsImp0aSI6IjAzZWNhYjdkNDE2ZDQ0YThhODFkY2MwNmRjMGZlOWU0IiwidXNlcl9pZCI6NSwiZ3JvdXBzIjpbXX0.tie9nigh66TM0xn-lXMfJiDAtR17nbhykLS2GktJZ9A"
    
    print("Analyzing sample JWT token...")
    analyze_jwt_token(sample_token)