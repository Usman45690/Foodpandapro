from rest_framework import serializers
from .models import MenuItem
from restaurant.models import Restaurant
from restaurant.serializers import RestaurantSerializer

class MenuItemSerializer(serializers.ModelSerializer):
    restaurant = RestaurantSerializer(read_only=True)
    restaurant_id = serializers.IntegerField(write_only=True)
    
    class Meta:
        model = MenuItem
        fields = '__all__'
        
    def create(self, validated_data):
        restaurant_id = validated_data.pop('restaurant_id')
        restaurant = Restaurant.objects.get(id=restaurant_id)
        menu_item = MenuItem.objects.create(restaurant=restaurant, **validated_data)
        return menu_item