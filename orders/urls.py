from django.urls import path
from . import views
from .views import CustomTokenRefreshView

urlpatterns = [
    # API endpoints (specific routes first)
    path('api/orders/', views.OrderListCreateAPIView.as_view(), name='order-list'),
    path('api/orders/<int:pk>/', views.OrderDetailAPIView.as_view(), name='order-detail'),
    path('api/orders/create/', views.create_order_api, name='create-order-api'),
    path('api/orders/<int:order_id>/update-status/', views.update_order_status_api, name='update-order-status-api'),
    
    path('api/menu-items/', views.MenuItemListCreateAPIView.as_view(), name='menu-item-list'),
    path('api/menu-items/<int:pk>/', views.MenuItemDetailAPIView.as_view(), name='menu-item-detail'),
    
    path('api/restaurants/', views.RestaurantListCreateAPIView.as_view(), name='restaurant-list'),
    path('api/restaurants/<int:pk>/', views.RestaurantDetailAPIView.as_view(), name='restaurant-detail'),
    
    # Custom API endpoints (similar to your code)
    path('api/v1/restaurants/', views.restaurants_api, name='restaurants-api'),
    path('api/v1/menu-items/', views.menu_items_api, name='menu-items-api'),
    path('api/v1/orders/', views.orders_api, name='orders-api'),
    
    # JWT Authentication endpoints
    path('api/current-user/', views.current_user, name='current-user'),
    path('api/register/', views.register_user, name='register-user'),
    path('api/decode-token/', views.decode_token, name='decode-token'),
    path('api/token/refresh/', views.CustomTokenRefreshView.as_view(), name='token-refresh'),
    
    # Serve the React app for all other routes (catch-all, must be last)
    path('', views.react_app, name='react_app'),
    path('<path:route>', views.react_app, name='react_app_routes'),
]