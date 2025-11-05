"""
Test script to demonstrate JWT decoding functionality
"""

import base64
import json
from datetime import datetime

def decode_jwt_part(part):
    """Decode a single part of a JWT token"""
    try:
        # Add padding if necessary
        padded_part = part + '=' * (4 - len(part) % 4)
        decoded = base64.urlsafe_b64decode(padded_part)
        return json.loads(decoded)
    except Exception as e:
        return {"error": str(e)}

def decode_jwt_token(token):
    """Decode a JWT token and return its components"""
    try:
        parts = token.split('.')
        if len(parts) != 3:
            return {"error": "Invalid JWT token format"}
        
        header, payload, signature = parts
        
        return {
            "header": decode_jwt_part(header),
            "payload": decode_jwt_part(payload),
            "signature": signature[:20] + "..." if len(signature) > 20 else signature
        }
    except Exception as e:
        return {"error": str(e)}

def format_timestamp(timestamp):
    """Format timestamp for better readability"""
    try:
        dt = datetime.fromtimestamp(timestamp)
        return f"{timestamp} ({dt.strftime('%Y-%m-%d %H:%M:%S')})"
    except:
        return str(timestamp)

def main():
    # Example JWT token (this is a sample, not a real token)
    sample_token = "eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJ0b2tlbl90eXBlIjoiYWNjZXNzIiwiZXhwIjoxNzYyMzUxMjg1LCJpYXQiOjE3NjIzNDc2ODUsImp0aSI6IjAzZWNhYjdkNDE2ZDQ0YThhODFkY2MwNmRjMGZlOWU0IiwidXNlcl9pZCI6NSwiZ3JvdXBzIjpbXX0.tie9nigh66TM0xn-lXMfJiDAtR17nbhykLS2GktJZ9A"
    
    print("JWT Token Decoder Demo")
    print("=" * 50)
    print(f"Token: {sample_token[:50]}...")
    print()
    
    # Decode the token
    result = decode_jwt_token(sample_token)
    
    if "error" in result:
        print(f"Error: {result['error']}")
        return
    
    # Display header
    print("HEADER")
    print("-" * 20)
    for key, value in result['header'].items():
        print(f"{key}: {value}")
    
    print("\nPAYLOAD")
    print("-" * 20)
    for key, value in result['payload'].items():
        # Format timestamps
        if key in ['exp', 'iat', 'nbf']:
            formatted_value = format_timestamp(value)
        else:
            formatted_value = value
        print(f"{key}: {formatted_value}")
    
    print(f"\nSIGNATURE (first 20 chars)")
    print("-" * 30)
    print(result['signature'])
    
    print("\n" + "=" * 50)
    print("JWT Token Structure:")
    print("1. Header: Contains metadata about the token (algorithm, type)")
    print("2. Payload: Contains the claims (user data, expiration, etc.)")
    print("3. Signature: Ensures token integrity and authenticity")
    print("\nThe signature is created by combining the header and payload")
    print("with a secret key using the algorithm specified in the header.")

if __name__ == "__main__":
    main()