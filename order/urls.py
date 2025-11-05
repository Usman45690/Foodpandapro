from django.urls import path
from . import views

urlpatterns = [
    # Class-based views
    path('api/orders/', views.OrderListCreateAPIView.as_view(), name='order-list'),
    path('api/orders/<int:pk>/', views.OrderDetailAPIView.as_view(), name='order-detail'),
    path('api/order-items/', views.OrderItemListCreateAPIView.as_view(), name='order-item-list'),
    path('api/order-items/<int:pk>/', views.OrderItemDetailAPIView.as_view(), name='order-item-detail'),
    
    # Function-based views
    path('api/v1/orders/', views.order_list, name='order-list-api'),
    path('api/v1/orders/<int:pk>/', views.order_detail, name='order-detail-api'),
    path('api/v1/order-items/', views.order_item_list, name='order-item-list-api'),
    path('api/v1/order-items/<int:pk>/', views.order_item_detail, name='order-item-detail-api'),
]