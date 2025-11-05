from django.test import TestCase
from django.contrib.auth.models import User
from orders.models import MenuItem, Restaurant
from .models import Cart, CartItem
from decimal import Decimal

class CartModelTest(TestCase):
    def setUp(self):
        # Create test user
        self.user = User.objects.create_user(
            username='testuser',
            password='testpass123'
        )
        
        # Create test restaurant
        self.restaurant = Restaurant.objects.create(
            name='Test Restaurant',
            description='A test restaurant',
            address='123 Test St',
            phone='555-1234'
        )
        
        # Create test menu item
        self.menu_item = MenuItem.objects.create(
            name='Test Item',
            description='A test menu item',
            price=Decimal('10.99')
        )
    
    def test_cart_creation(self):
        """Test that a cart can be created for a user"""
        cart = Cart.objects.create(user=self.user)
        self.assertEqual(cart.user, self.user)
        self.assertEqual(cart.items.count(), 0)
    
    def test_add_item_to_cart(self):
        """Test that items can be added to a cart"""
        cart = Cart.objects.create(user=self.user)
        cart_item = CartItem.objects.create(
            cart=cart,
            menu_item=self.menu_item,
            restaurant=self.restaurant,
            quantity=2
        )
        
        self.assertEqual(cart.items.count(), 1)
        self.assertEqual(cart_item.quantity, 2)
        self.assertEqual(cart_item.get_total_price(), Decimal('21.98'))
    
    def test_cart_total_price(self):
        """Test that cart calculates total price correctly"""
        cart = Cart.objects.create(user=self.user)
        CartItem.objects.create(
            cart=cart,
            menu_item=self.menu_item,
            restaurant=self.restaurant,
            quantity=2
        )
        
        # Add another item
        menu_item2 = MenuItem.objects.create(
            name='Test Item 2',
            description='Another test menu item',
            price=Decimal('5.50')
        )
        CartItem.objects.create(
            cart=cart,
            menu_item=menu_item2,
            restaurant=self.restaurant,
            quantity=1
        )
        
        self.assertEqual(cart.get_total_price(), Decimal('27.48'))  # (10.99 * 2) + (5.50 * 1)
        self.assertEqual(cart.get_total_items(), 3)  # 2 + 1