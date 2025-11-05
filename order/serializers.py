from rest_framework import serializers
from .models import Order, OrderItem
from django.contrib.auth.models import User
from restaurant.models import Restaurant
from menu.models import MenuItem
from restaurant.serializers import RestaurantSerializer
from menu.serializers import MenuItemSerializer

class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ['id', 'username', 'email']

class OrderItemSerializer(serializers.ModelSerializer):
    menu_item = MenuItemSerializer(read_only=True)
    menu_item_id = serializers.IntegerField(write_only=True)
    
    class Meta:
        model = OrderItem
        fields = '__all__'
        
    def create(self, validated_data):
        menu_item_id = validated_data.pop('menu_item_id')
        menu_item = MenuItem.objects.get(id=menu_item_id)
        order_item = OrderItem.objects.create(menu_item=menu_item, **validated_data)
        return order_item

class OrderSerializer(serializers.ModelSerializer):
    customer = UserSerializer(read_only=True)
    customer_id = serializers.IntegerField(write_only=True)
    restaurant = RestaurantSerializer(read_only=True)
    restaurant_id = serializers.IntegerField(write_only=True)
    items = OrderItemSerializer(many=True, read_only=True)
    
    class Meta:
        model = Order
        fields = '__all__'
        
    def create(self, validated_data):
        customer_id = validated_data.pop('customer_id')
        restaurant_id = validated_data.pop('restaurant_id')
        customer = User.objects.get(id=customer_id)
        restaurant = Restaurant.objects.get(id=restaurant_id)
        order = Order.objects.create(customer=customer, restaurant=restaurant, **validated_data)
        return order