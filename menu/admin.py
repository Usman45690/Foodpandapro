from django.contrib import admin
from .models import MenuItem

@admin.register(MenuItem)
class MenuItemAdmin(admin.ModelAdmin):
    list_display = ('name', 'restaurant', 'price', 'is_available', 'created_at')
    search_fields = ('name', 'description')
    list_filter = ('restaurant', 'is_available', 'created_at')