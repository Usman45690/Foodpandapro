from django.core.management.base import BaseCommand
from django.contrib.auth.models import User
from order.models import Order, OrderItem
from restaurant.models import Restaurant
from menu.models import MenuItem

class Command(BaseCommand):
    help = 'Populate the database with sample orders'

    def handle(self, *args, **options):
        # Get or create a user
        user, _ = User.objects.get_or_create(
            username='testuser',
            defaults={
                'email': 'test@example.com',
                'first_name': 'Test',
                'last_name': 'User'
            }
        )
        # Set password if user was created
        if not user.password:
            user.set_password('testpass123')
            user.save()

        # Get restaurants
        restaurant1, _ = Restaurant.objects.get_or_create(
            name='Burger Palace',
            defaults={
                'description': 'Best burgers in town',
                'address': '123 Main St, City',
                'phone': '555-1234'
            }
        )
        
        restaurant2, _ = Restaurant.objects.get_or_create(
            name='Pizza Corner',
            defaults={
                'description': 'Authentic Italian pizza',
                'address': '456 Oak Ave, City',
                'phone': '555-5678'
            }
        )

        # Get menu items
        burger, _ = MenuItem.objects.get_or_create(
            name='Classic Burger',
            restaurant=restaurant1,
            defaults={
                'description': 'Juicy beef patty with lettuce and tomato',
                'price': 8.99,
                'is_available': True
            }
        )
        
        pizza, _ = MenuItem.objects.get_or_create(
            name='Margherita Pizza',
            restaurant=restaurant2,
            defaults={
                'description': 'Classic pizza with tomato sauce and mozzarella',
                'price': 12.99,
                'is_available': True
            }
        )

        # Create sample orders
        order1 = Order.objects.create(
            customer=user,
            restaurant=restaurant1,
            total_price=17.98,
            status='preparing'
        )
        
        order2 = Order.objects.create(
            customer=user,
            restaurant=restaurant2,
            total_price=12.99,
            status='delivered'
        )

        # Create order items
        OrderItem.objects.create(
            order=order1,
            menu_item=burger,
            quantity=2
        )
        
        OrderItem.objects.create(
            order=order2,
            menu_item=pizza,
            quantity=1
        )

        self.stdout.write(
            self.style.SUCCESS('Successfully populated sample orders')
        )