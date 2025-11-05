from django.core.management.base import BaseCommand
from restaurant.models import Restaurant

class Command(BaseCommand):
    help = 'Populate the database with sample restaurants'

    def handle(self, *args, **options):
        # Create sample restaurants
        restaurants = [
            {
                'name': 'Burger Palace',
                'description': 'Best burgers in town',
                'address': '123 Main St, City',
                'phone': '555-1234'
            },
            {
                'name': 'Pizza Corner',
                'description': 'Authentic Italian pizza',
                'address': '456 Oak Ave, City',
                'phone': '555-5678'
            },
            {
                'name': 'Sushi House',
                'description': 'Fresh sushi and Japanese cuisine',
                'address': '789 Pine Rd, City',
                'phone': '555-9012'
            }
        ]

        for restaurant_data in restaurants:
            restaurant, created = Restaurant.objects.get_or_create(
                name=restaurant_data['name'],
                defaults=restaurant_data
            )
            if created:
                self.stdout.write(
                    self.style.SUCCESS(f'Successfully created restaurant "{restaurant.name}"')
                )
            else:
                self.stdout.write(
                    self.style.WARNING(f'Restaurant "{restaurant.name}" already exists')
                )

        self.stdout.write(
            self.style.SUCCESS('Finished populating restaurants')
        )