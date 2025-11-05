from django.urls import path
from . import views

urlpatterns = [
    # Class-based views
    path('api/restaurants/', views.RestaurantListCreateAPIView.as_view(), name='restaurant-list'),
    path('api/restaurants/<int:pk>/', views.RestaurantDetailAPIView.as_view(), name='restaurant-detail'),
    
    # Function-based views
    path('api/v1/restaurants/', views.restaurant_list, name='restaurant-list-api'),
    path('api/v1/restaurants/<int:pk>/', views.restaurant_detail, name='restaurant-detail-api'),
]