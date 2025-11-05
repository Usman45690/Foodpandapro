#!/usr/bin/env python3
"""
JWT Token Analysis Tool
This script can decode JWT tokens and display their contents
"""

import base64
import json
import sys
import argparse
from datetime import datetime

def add_padding(s):
    """Add padding to base64 string if needed"""
    return s + '=' * (4 - len(s) % 4)

def decode_jwt_part(part):
    """Decode a single part of a JWT token"""
    try:
        padded_part = add_padding(part)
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

def format_payload_data(payload):
    """Format payload data for better readability"""
    formatted = {}
    for key, value in payload.items():
        if key == 'exp' or key == 'iat' or key == 'nbf':
            # Format timestamps
            try:
                dt = datetime.fromtimestamp(value)
                formatted[key] = f"{value} ({dt.strftime('%Y-%m-%d %H:%M:%S')})"
            except:
                formatted[key] = value
        else:
            formatted[key] = value
    return formatted

def main():
    parser = argparse.ArgumentParser(description='Decode JWT tokens')
    parser.add_argument('token', help='JWT token to decode')
    parser.add_argument('--format', choices=['json', 'table'], default='table', 
                       help='Output format (default: table)')
    
    args = parser.parse_args()
    
    print("JWT Token Decoder")
    print("=" * 50)
    print(f"Token: {args.token[:50]}{'...' if len(args.token) > 50 else ''}")
    print()
    
    result = decode_jwt_token(args.token)
    
    if "error" in result:
        print(f"Error: {result['error']}")
        return
    
    if args.format == 'json':
        print(json.dumps(result, indent=2))
    else:
        # Table format
        print("HEADER")
        print("-" * 20)
        for key, value in result['header'].items():
            print(f"{key}: {value}")
        
        print("\nPAYLOAD")
        print("-" * 20)
        formatted_payload = format_payload_data(result['payload'])
        for key, value in formatted_payload.items():
            print(f"{key}: {value}")
        
        print(f"\nSIGNATURE (first 20 chars)")
        print("-" * 30)
        print(result['signature'])

if __name__ == "__main__":
    main()