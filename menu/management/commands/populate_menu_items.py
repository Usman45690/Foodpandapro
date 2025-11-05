from django.core.management.base import BaseCommand
from menu.models import MenuItem
from restaurant.models import Restaurant

class Command(BaseCommand):
    help = 'Populate the database with sample menu items'

    def handle(self, *args, **options):
        # Get or create restaurants first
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
        
        restaurant3, _ = Restaurant.objects.get_or_create(
            name='Sushi House',
            defaults={
                'description': 'Fresh sushi and Japanese cuisine',
                'address': '789 Pine Rd, City',
                'phone': '555-9012'
            }
        )

        # Create sample menu items
        menu_items = [
            # Burger Palace items
            {
                'name': 'Classic Burger',
                'description': 'Juicy beef patty with lettuce and tomato',
                'price': 8.99,
                'restaurant': restaurant1,
                'is_available': True
            },
            {
                'name': 'Cheeseburger',
                'description': 'Classic burger with melted cheese',
                'price': 9.99,
                'restaurant': restaurant1,
                'is_available': True
            },
            {
                'name': 'Veggie Burger',
                'description': 'Plant-based burger with fresh vegetables',
                'price': 7.99,
                'restaurant': restaurant1,
                'is_available': True
            },
            
            # Pizza Corner items
            {
                'name': 'Margherita Pizza',
                'description': 'Classic pizza with tomato sauce and mozzarella',
                'price': 12.99,
                'restaurant': restaurant2,
                'is_available': True
            },
            {
                'name': 'Pepperoni Pizza',
                'description': 'Pizza topped with spicy pepperoni',
                'price': 14.99,
                'restaurant': restaurant2,
                'is_available': True
            },
            {
                'name': 'Vegetarian Pizza',
                'description': 'Pizza with assorted vegetables',
                'price': 13.99,
                'restaurant': restaurant2,
                'is_available': True
            },
            
            # Sushi House items
            {
                'name': 'California Roll',
                'description': 'Crab, avocado, and cucumber roll',
                'price': 6.99,
                'restaurant': restaurant3,
                'is_available': True
            },
            {
                'name': 'Spicy Tuna Roll',
                'description': 'Tuna with spicy mayo',
                'price': 7.99,
                'restaurant': restaurant3,
                'is_available': True
            },
            {
                'name': 'Salmon Sashimi',
                'description': 'Fresh salmon slices',
                'price': 9.99,
                'restaurant': restaurant3,
                'is_available': True
            }
        ]

        for item_data in menu_items:
            item, created = MenuItem.objects.get_or_create(
                name=item_data['name'],
                restaurant=item_data['restaurant'],
                defaults=item_data
            )
            if created:
                self.stdout.write(
                    self.style.SUCCESS(f'Successfully created menu item "{item.name}" for {item.restaurant.name}')
                )
            else:
                self.stdout.write(
                    self.style.WARNING(f'Menu item "{item.name}" for {item.restaurant.name} already exists')
                )

        self.stdout.write(
            self.style.SUCCESS('Finished populating menu items')
        )