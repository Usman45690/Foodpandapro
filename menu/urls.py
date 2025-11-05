from django.urls import path
from . import views

urlpatterns = [
    # Class-based views
    path('api/menu-items/', views.MenuItemListCreateAPIView.as_view(), name='menu-item-list'),
    path('api/menu-items/<int:pk>/', views.MenuItemDetailAPIView.as_view(), name='menu-item-detail'),
    
    # Function-based views
    path('api/v1/menu-items/', views.menu_item_list, name='menu-item-list-api'),
    path('api/v1/menu-items/<int:pk>/', views.menu_item_detail, name='menu-item-detail-api'),
]