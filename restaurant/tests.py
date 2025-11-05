from django.test import TestCase
from django.urls import reverse
from rest_framework import status
from rest_framework.test import APITestCase
from .models import Restaurant

class RestaurantAPITestCase(APITestCase):
    def setUp(self):
        self.restaurant = Restaurant.objects.create(
            name='Test Restaurant',
            description='A test restaurant',
            address='123 Test St',
            phone='555-1234'
        )

    def test_get_restaurants(self):
        url = reverse('restaurant-list')
        response = self.client.get(url)
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(len(response.data), 1)

    def test_create_restaurant(self):
        url = reverse('restaurant-list')
        data = {
            'name': 'New Restaurant',
            'description': 'A new restaurant',
            'address': '456 New St',
            'phone': '555-5678'
        }
        response = self.client.post(url, data, format='json')
        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        self.assertEqual(Restaurant.objects.count(), 2)
        self.assertEqual(response.data['name'], 'New Restaurant')