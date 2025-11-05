from django.contrib import admin
from .models import Order, OrderItem

@admin.register(Order)
class OrderAdmin(admin.ModelAdmin):
    list_display = ('id', 'customer', 'restaurant', 'total_price', 'status', 'created_at')
    search_fields = ('customer__username', 'restaurant__name')
    list_filter = ('status', 'created_at', 'restaurant')

@admin.register(OrderItem)
class OrderItemAdmin(admin.ModelAdmin):
    list_display = ('order', 'menu_item', 'quantity', 'get_total_price')
    search_fields = ('order__id', 'menu_item__name')
    
    def get_total_price(self, obj):
        return obj.get_total_price()
    get_total_price.short_description = 'Total Price'