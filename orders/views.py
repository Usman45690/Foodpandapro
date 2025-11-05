from django.shortcuts import render, get_object_or_404
from django.http import JsonResponse
from rest_framework import generics, status
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated, AllowAny
from rest_framework.response import Response
from rest_framework_simplejwt.tokens import RefreshToken, AccessToken
from rest_framework_simplejwt.views import TokenRefreshView
from rest_framework_simplejwt.exceptions import TokenError
from django.contrib.auth.models import User
import json
from .models import Order, MenuItem, Restaurant
from .serializers import OrderSerializer, MenuItemSerializer, RestaurantSerializer

def react_app(request):
    """Serve the React app for all routes"""
    return render(request, 'orders/base.html')

# Original views from the application
class OrderListCreateAPIView(generics.ListCreateAPIView):
    queryset = Order.objects.all()
    serializer_class = OrderSerializer

class OrderDetailAPIView(generics.RetrieveUpdateDestroyAPIView):
    queryset = Order.objects.all()
    serializer_class = OrderSerializer

class MenuItemListCreateAPIView(generics.ListCreateAPIView):
    queryset = MenuItem.objects.all()
    serializer_class = MenuItemSerializer

class MenuItemDetailAPIView(generics.RetrieveUpdateDestroyAPIView):
    queryset = MenuItem.objects.all()
    serializer_class = MenuItemSerializer

class RestaurantListCreateAPIView(generics.ListCreateAPIView):
    queryset = Restaurant.objects.all()
    serializer_class = RestaurantSerializer

class RestaurantDetailAPIView(generics.RetrieveUpdateDestroyAPIView):
    queryset = Restaurant.objects.all()
    serializer_class = RestaurantSerializer

@api_view(['GET'])
def restaurants_api(request):
    restaurants = Restaurant.objects.all()
    serializer = RestaurantSerializer(restaurants, many=True)
    return Response(serializer.data)

@api_view(['GET'])
def menu_items_api(request):
    menu_items = MenuItem.objects.all()
    serializer = MenuItemSerializer(menu_items, many=True)
    return Response(serializer.data)

@api_view(['GET'])
def orders_api(request):
    orders = Order.objects.all()
    serializer = OrderSerializer(orders, many=True)
    return Response(serializer.data)

@api_view(['POST'])
def create_order_api(request):
    serializer = OrderSerializer(data=request.data)
    if serializer.is_valid():
        serializer.save()
        return Response(serializer.data, status=status.HTTP_201_CREATED)
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

@api_view(['PUT'])
def update_order_status_api(request, order_id):
    order = get_object_or_404(Order, id=order_id)
    status_value = request.data.get('status')
    if status_value:
        order.status = status_value
        order.save()
        serializer = OrderSerializer(order)
        return Response(serializer.data)
    return Response({'error': 'Status is required'}, status=status.HTTP_400_BAD_REQUEST)

# JWT Authentication views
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

# Custom refresh token view
class CustomTokenRefreshView(TokenRefreshView):
    """
    Custom refresh token view that provides additional information
    """
    def post(self, request, *args, **kwargs):
        try:
            response = super().post(request, *args, **kwargs)
            
            # If refresh is successful, add user information to response
            if response.status_code == 200:
                refresh_token = request.data.get('refresh')
                if refresh_token:
                    try:
                        # Decode refresh token to get user info
                        token = RefreshToken(refresh_token)
                        user_id = token.get('user_id')
                        if user_id:
                            user = User.objects.get(id=user_id)
                            response.data['user'] = {
                                'id': user.id,
                                'username': user.username,
                                'email': user.email,
                            }
                    except (TokenError, User.DoesNotExist):
                        pass  # If we can't get user info, continue with original response
            
            return response
        except TokenError as e:
            return Response({'error': str(e)}, status=401)
