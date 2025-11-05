from django.shortcuts import get_object_or_404
from django.contrib.auth.decorators import login_required
from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
from django.utils.decorators import method_decorator
from django.views import View
from django.contrib.auth.models import User
from .models import Cart, CartItem
from orders.models import MenuItem, Restaurant
import json
from decimal import Decimal

# REST Framework imports
from rest_framework import generics, status
from rest_framework.decorators import api_view, permission_classes
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from .serializers import CartSerializer, CartItemSerializer

@csrf_exempt
def add_to_cart(request):
    if request.method == 'POST':
        try:
            # Parse JSON data from request body
            data = json.loads(request.body)
            
            # Get required data
            user_id = data.get('user_id')
            menu_item_id = data.get('menu_item_id')
            restaurant_id = data.get('restaurant_id')
            quantity = data.get('quantity', 1)
            
            # Validate required fields
            if not all([user_id, menu_item_id, restaurant_id]):
                return JsonResponse({
                    'error': 'user_id, menu_item_id, and restaurant_id are required'
                }, status=400)
            
            # Get related objects
            user = get_object_or_404(User, id=user_id)
            menu_item = get_object_or_404(MenuItem, id=menu_item_id)
            restaurant = get_object_or_404(Restaurant, id=restaurant_id)
            
            # Get or create cart for user
            cart, created = Cart.objects.get_or_create(user=user)
            
            # Check if item already exists in cart
            cart_item, created = CartItem.objects.get_or_create(
                cart=cart,
                menu_item=menu_item,
                restaurant=restaurant,
                defaults={'quantity': quantity}
            )
            
            # If item already exists, update quantity
            if not created:
                cart_item.quantity += quantity
                cart_item.save()
            
            return JsonResponse({
                'message': 'Item added to cart successfully',
                'cart_item_id': cart_item.id,
                'quantity': cart_item.quantity
            }, status=201)
            
        except Exception as e:
            return JsonResponse({'error': str(e)}, status=400)
    
    return JsonResponse({'error': 'Method not allowed'}, status=405)

@csrf_exempt
def get_cart(request, user_id):
    if request.method == 'GET':
        try:
            user = get_object_or_404(User, id=user_id)
            cart, created = Cart.objects.get_or_create(user=user)
            
            # Get cart items
            cart_items = cart.items.all().select_related('menu_item', 'restaurant')
            
            items_data = []
            for item in cart_items:
                items_data.append({
                    'id': item.id,
                    'menu_item': {
                        'id': item.menu_item.id,
                        'name': item.menu_item.name,
                        'price': str(item.menu_item.price),
                    },
                    'restaurant': {
                        'id': item.restaurant.id,
                        'name': item.restaurant.name,
                    },
                    'quantity': item.quantity,
                    'total_price': str(item.get_total_price()),
                })
            
            return JsonResponse({
                'cart_id': cart.id,
                'items': items_data,
                'total_items': cart.get_total_items(),
                'total_price': str(cart.get_total_price()),
            }, status=200)
            
        except Exception as e:
            return JsonResponse({'error': str(e)}, status=400)
    
    return JsonResponse({'error': 'Method not allowed'}, status=405)

@csrf_exempt
def remove_from_cart(request, cart_item_id):
    if request.method == 'DELETE':
        try:
            cart_item = get_object_or_404(CartItem, id=cart_item_id)
            cart_item.delete()
            
            return JsonResponse({
                'message': 'Item removed from cart successfully'
            }, status=200)
            
        except Exception as e:
            return JsonResponse({'error': str(e)}, status=400)
    
    return JsonResponse({'error': 'Method not allowed'}, status=405)

@csrf_exempt
def update_cart_item(request, cart_item_id):
    if request.method == 'PUT':
        try:
            # Parse JSON data from request body
            data = json.loads(request.body)
            
            # Get quantity from data
            quantity = data.get('quantity')
            
            if quantity is None:
                return JsonResponse({
                    'error': 'quantity is required'
                }, status=400)
            
            # Get cart item
            cart_item = get_object_or_404(CartItem, id=cart_item_id)
            
            # Update quantity
            cart_item.quantity = quantity
            cart_item.save()
            
            return JsonResponse({
                'message': 'Cart item updated successfully',
                'cart_item_id': cart_item.id,
                'quantity': cart_item.quantity,
                'total_price': str(cart_item.get_total_price()),
            }, status=200)
            
        except Exception as e:
            return JsonResponse({'error': str(e)}, status=400)
    
    return JsonResponse({'error': 'Method not allowed'}, status=405)


# REST Framework Views
class CartListCreateAPIView(generics.ListCreateAPIView):
    queryset = Cart.objects.all()
    serializer_class = CartSerializer
    permission_classes = [IsAuthenticated]

class CartDetailAPIView(generics.RetrieveUpdateDestroyAPIView):
    queryset = Cart.objects.all()
    serializer_class = CartSerializer
    permission_classes = [IsAuthenticated]

class CartItemListCreateAPIView(generics.ListCreateAPIView):
    queryset = CartItem.objects.all().select_related('cart', 'menu_item', 'restaurant')
    serializer_class = CartItemSerializer
    permission_classes = [IsAuthenticated]

class CartItemDetailAPIView(generics.RetrieveUpdateDestroyAPIView):
    queryset = CartItem.objects.all().select_related('cart', 'menu_item', 'restaurant')
    serializer_class = CartItemSerializer
    permission_classes = [IsAuthenticated]

@api_view(['POST'])
@permission_classes([IsAuthenticated])
def add_to_cart_api(request):
    """API endpoint to add an item to cart"""
    try:
        # Get required data
        user_id = request.data.get('user_id')
        menu_item_id = request.data.get('menu_item_id')
        restaurant_id = request.data.get('restaurant_id')
        quantity = request.data.get('quantity', 1)
        
        # Validate required fields
        if not all([user_id, menu_item_id, restaurant_id]):
            return Response({
                'error': 'user_id, menu_item_id, and restaurant_id are required'
            }, status=status.HTTP_400_BAD_REQUEST)
        
        # Get related objects
        user = get_object_or_404(User, id=user_id)
        menu_item = get_object_or_404(MenuItem, id=menu_item_id)
        restaurant = get_object_or_404(Restaurant, id=restaurant_id)
        
        # Get or create cart for user
        cart, created = Cart.objects.get_or_create(user=user)
        
        # Check if item already exists in cart
        cart_item, created = CartItem.objects.get_or_create(
            cart=cart,
            menu_item=menu_item,
            restaurant=restaurant,
            defaults={'quantity': quantity}
        )
        
        # If item already exists, update quantity
        if not created:
            cart_item.quantity += quantity
            cart_item.save()
        
        # Serialize and return the updated cart
        serializer = CartSerializer(cart)
        return Response(serializer.data, status=status.HTTP_201_CREATED)
        
    except Exception as e:
        return Response({'error': str(e)}, status=status.HTTP_400_BAD_REQUEST)