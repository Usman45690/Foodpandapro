from django.core.management.base import BaseCommand
from rest_framework_simplejwt.tokens import AccessToken, RefreshToken
import json

class Command(BaseCommand):
    help = 'Decode a JWT token and display its contents'

    def add_arguments(self, parser):
        parser.add_argument('token', type=str, help='The JWT token to decode')
        parser.add_argument(
            '--type',
            type=str,
            default='access',
            choices=['access', 'refresh'],
            help='Type of token (access or refresh)'
        )

    def handle(self, *args, **options):
        token_string = options['token']
        token_type = options['type']
        
        try:
            if token_type == 'access':
                token = AccessToken(token_string)
            else:
                token = RefreshToken(token_string)
            
            # Display token payload
            self.stdout.write(
                self.style.SUCCESS(f'\n{token_type.capitalize()} Token Payload:')
            )
            
            # Convert token to dict to display all claims
            payload = dict(token)
            for key, value in payload.items():
                self.stdout.write(f'  {key}: {value}')
            
            # Display token type and expiration
            self.stdout.write(
                self.style.SUCCESS(f'\nToken Type: {payload.get("token_type", "Unknown")}')
            )
            
            # Display expiration info
            if 'exp' in payload:
                from datetime import datetime
                exp_time = datetime.fromtimestamp(payload['exp'])
                self.stdout.write(
                    self.style.SUCCESS(f'Expires: {exp_time}')
                )
            
            # Display user info if available
            if 'user_id' in payload:
                self.stdout.write(
                    self.style.SUCCESS(f'User ID: {payload["user_id"]}')
                )
                
        except Exception as e:
            self.stdout.write(
                self.style.ERROR(f'Error decoding token: {str(e)}')
            )