from django.core.management.base import BaseCommand
from django.contrib.auth.models import User
from orders.models import Order, MenuItem, OrderItem, Restaurant
from decimal import Decimal
import random

class Command(BaseCommand):
    help = 'Populate the database with sample orders'

    def handle(self, *args, **options):
        # Create some sample users if they don't exist
        users_data = [
            {'username': 'john_doe', 'email': 'john@example.com', 'password': 'password123'},
            {'username': 'jane_smith', 'email': 'jane@example.com', 'password': 'password123'},
            {'username': 'bob_johnson', 'email': 'bob@example.com', 'password': 'password123'},
        ]
        
        users = []
        for user_data in users_data:
            user, created = User.objects.get_or_create(
                username=user_data['username'],
                defaults={
                    'email': user_data['email']
                }
            )
            if created:
                user.set_password(user_data['password'])
                user.save()
                self.stdout.write(f'Created user: {user.username}')
            else:
                self.stdout.write(f'User already exists: {user.username}')
            users.append(user)
        
        # Create sample restaurants
        restaurants_data = [
            {'name': 'Pizza Palace', 'address': '123 Pizza St, Foodville', 'phone': '555-1234'},
            {'name': 'Burger Barn', 'address': '456 Burger Ave, Grilltown', 'phone': '555-5678'},
            {'name': 'Sushi Spot', 'address': '789 Sushi Rd, Seaview', 'phone': '555-9012'},
        ]
        
        restaurants = []
        for restaurant_data in restaurants_data:
            restaurant, created = Restaurant.objects.get_or_create(
                name=restaurant_data['name'],
                defaults={
                    'address': restaurant_data['address'],
                    'phone': restaurant_data['phone']
                }
            )
            if created:
                self.stdout.write(f'Created restaurant: {restaurant.name}')
            else:
                self.stdout.write(f'Restaurant already exists: {restaurant.name}')
            restaurants.append(restaurant)
        
        # Create sample menu items
        menu_items_data = [
            {'name': 'Margherita Pizza', 'description': 'Classic pizza with tomato and mozzarella', 'price': Decimal('12.99')},
            {'name': 'Pepperoni Pizza', 'description': 'Pizza with pepperoni and cheese', 'price': Decimal('14.99')},
            {'name': 'Cheeseburger', 'description': 'Juicy beef burger with cheese', 'price': Decimal('9.99')},
            {'name': 'Fries', 'description': 'Crispy golden fries', 'price': Decimal('3.99')},
            {'name': 'California Roll', 'description': 'Crab, avocado, and cucumber', 'price': Decimal('8.99')},
            {'name': 'Salmon Sashimi', 'description': 'Fresh salmon slices', 'price': Decimal('12.99')},
        ]
        
        menu_items = []
        for item_data in menu_items_data:
            item, created = MenuItem.objects.get_or_create(
                name=item_data['name'],
                defaults={
                    'description': item_data['description'],
                    'price': item_data['price']
                }
            )
            if created:
                self.stdout.write(f'Created menu item: {item.name}')
            else:
                self.stdout.write(f'Menu item already exists: {item.name}')
            menu_items.append(item)
        
        # Create sample orders
        statuses = ['preparing', 'delivered', 'cancelled']
        
        # Create 10 sample orders
        for i in range(10):
            # Select a random restaurant and customer
            restaurant = random.choice(restaurants)
            customer = random.choice(users)
            
            # Create the order
            order = Order.objects.create(
                customer=customer,
                restaurant=restaurant,
                total_price=Decimal('0.00'),
                status=random.choice(statuses)
            )
            
            # Add random order items
            total_price = Decimal('0.00')
            num_items = random.randint(1, 5)
            selected_items = random.sample(menu_items, min(num_items, len(menu_items)))
            
            for item in selected_items:
                quantity = random.randint(1, 3)
                order_item = OrderItem.objects.create(
                    order=order,
                    menu_item=item,
                    quantity=quantity
                )
                total_price += item.price * quantity
                self.stdout.write(f'  Added {quantity} x {item.name} to order #{order.id}')
            
            # Update the order total price
            order.total_price = total_price
            order.save()
            
            self.stdout.write(f'Created order #{order.id} for {order.customer.username} at {order.restaurant.name}')
        
        self.stdout.write(
            self.style.SUCCESS('Successfully populated the database with sample orders')
        )