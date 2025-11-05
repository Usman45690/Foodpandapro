from django.shortcuts import render
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated, AllowAny
from rest_framework.response import Response
from rest_framework_simplejwt.tokens import RefreshToken, AccessToken
from django.contrib.auth.models import User
import json

def react_app(request):
    """Serve the React app for all routes"""
    return render(request, 'orders/base.html')

@api_view(['GET'])
@permission_classes([IsAuthenticated])
def current_user(request):
    """
    Determine the current user by their token and return their data
    """
    user = request.user
    return Response({
        'id': user.id,
        'username': user.username,
        'email': user.email,
        'first_name': user.first_name,
        'last_name': user.last_name,
    })

@api_view(['POST'])
@permission_classes([AllowAny])
def register_user(request):
    """
    Register a new user
    """
    username = request.data.get('username')
    password = request.data.get('password')
    email = request.data.get('email', '')
    
    if not username or not password:
        return Response({'error': 'Username and password are required'}, status=400)
    
    if User.objects.filter(username=username).exists():
        return Response({'error': 'Username already exists'}, status=400)
    
    user = User.objects.create_user(
        username=username,
        password=password,
        email=email
    )
    
    # Generate tokens for the new user
    refresh = RefreshToken.for_user(user)
    
    return Response({
        'user': {
            'id': user.id,
            'username': user.username,
            'email': user.email,
        },
        'refresh': str(refresh),
        'access': str(refresh.access_token),
    }, status=201)

@api_view(['POST'])
@permission_classes([AllowAny])
def decode_token(request):
    """
    Decode a JWT token and return its contents
    """
    token_string = request.data.get('token')
    token_type = request.data.get('type', 'access')
    
    if not token_string:
        return Response({'error': 'Token is required'}, status=400)
    
    try:
        if token_type == 'access':
            token = AccessToken(token_string)
        elif token_type == 'refresh':
            token = RefreshToken(token_string)
        else:
            return Response({'error': 'Invalid token type'}, status=400)
        
        # Convert token to dict to display all claims
        payload = dict(token)
        
        return Response({
            'payload': payload,
            'token_type': payload.get('token_type', 'Unknown'),
            'user_id': payload.get('user_id'),
            'expires_at': payload.get('exp')
        })
        
    except Exception as e:
        return Response({'error': f'Error decoding token: {str(e)}'}, status=400)