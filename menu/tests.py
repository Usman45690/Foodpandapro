from django.test import TestCase
from django.urls import reverse
from rest_framework import status
from rest_framework.test import APITestCase
from .models import MenuItem
from restaurant.models import Restaurant

class MenuItemAPITestCase(APITestCase):
    def setUp(self):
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

    def test_get_menu_items(self):
        url = reverse('menu-item-list')
        response = self.client.get(url)
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(len(response.data), 1)

    def test_create_menu_item(self):
        url = reverse('menu-item-list')
        data = {
            'name': 'New Item',
            'description': 'A new menu item',
            'price': '15.99',
            'restaurant_id': self.restaurant.id
        }
        response = self.client.post(url, data, format='json')
        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        self.assertEqual(MenuItem.objects.count(), 2)
        self.assertEqual(response.data['name'], 'New Item')