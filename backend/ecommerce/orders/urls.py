# orders/urls.py
from django.urls import path
from .views import CheckoutView, OrderDetailView,SellerOrderListView

urlpatterns = [
    path('checkout/', CheckoutView.as_view(), name='checkout'),
    path('order/<int:order_id>/', OrderDetailView.as_view(), name='order-detail'),
    path('seller/', SellerOrderListView.as_view(), name='seller-orders'),
]
