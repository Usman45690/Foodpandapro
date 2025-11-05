from django.core.management.base import BaseCommand
from orders.models import Restaurant

class Command(BaseCommand):
    help = 'Test Restaurant model'

    def handle(self, *args, **options):
        try:
            # Try to create a restaurant
            restaurant = Restaurant.objects.create(
                name="Test Restaurant",
                description="A test restaurant",
                address="123 Test Street",
                phone="555-1234"
            )
            self.stdout.write(
                self.style.SUCCESS(f'Successfully created restaurant: {restaurant.name}')
            )
            
            # Try to get all restaurants
            restaurants = Restaurant.objects.all()
            self.stdout.write(
                self.style.SUCCESS(f'Found {restaurants.count()} restaurants')
            )
        except Exception as e:
            self.stdout.write(
                self.style.ERROR(f'Error: {str(e)}')
            )