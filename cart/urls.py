from django.urls import path
from . import views

urlpatterns = [
    # Custom API endpoints
    path('add/', views.add_to_cart, name='add-to-cart'),
    path('<int:user_id>/', views.get_cart, name='get-cart'),
    path('remove/<int:cart_item_id>/', views.remove_from_cart, name='remove-from-cart'),
    path('update/<int:cart_item_id>/', views.update_cart_item, name='update-cart-item'),
    
    # REST API endpoints
    path('api/carts/', views.CartListCreateAPIView.as_view(), name='cart-list'),
    path('api/carts/<int:pk>/', views.CartDetailAPIView.as_view(), name='cart-detail'),
    path('api/cart-items/', views.CartItemListCreateAPIView.as_view(), name='cart-item-list'),
    path('api/cart-items/<int:pk>/', views.CartItemDetailAPIView.as_view(), name='cart-item-detail'),
    path('api/add/', views.add_to_cart_api, name='add-to-cart-api'),
]