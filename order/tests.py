from django.test import TestCase
from django.urls import reverse
from rest_framework import status
from rest_framework.test import APITestCase
from django.contrib.auth.models import User
from .models import Order, OrderItem
from restaurant.models import Restaurant
from menu.models import MenuItem

class OrderAPITestCase(APITestCase):
    def setUp(self):
        self.user = User.objects.create_user(
            username='testuser',
            password='testpass123'
        )
        
        self.restaurant = Restaurant.objects.create(
            name='Test Restaurant',
            description='A test restaurant',
            address='123 Test St',
            phone='555-1234'
        )
        
        self.menu_item = MenuItem.objects.create(
            name='Test Item',
            description='A test menu item',
            price=10.99,
            restaurant=self.restaurant
        )
        
        self.order = Order.objects.create(
            customer=self.user,
            restaurant=self.restaurant,
            total_price=10.99,
            status='preparing'
        )

    def test_get_orders(self):
        url = reverse('order-list')
        response = self.client.get(url)
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(len(response.data), 1)

    def test_create_order(self):
        url = reverse('order-list')
        data = {
            'customer_id': self.user.id,
            'restaurant_id': self.restaurant.id,
            'total_price': '21.98',
            'status': 'preparing'
        }
        response = self.client.post(url, data, format='json')
        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        self.assertEqual(Order.objects.count(), 2)
        self.assertEqual(response.data['total_price'], '21.98')