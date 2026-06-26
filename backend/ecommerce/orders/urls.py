from django.urls import path

from .views import (
    CheckoutView,
    CustomerOrderListView,
    OrderDetailView,
    SellerOrderListView,
)

urlpatterns = [

    path("", CustomerOrderListView.as_view()),

    path("checkout/", CheckoutView.as_view()),

    path("order/<int:order_id>/", OrderDetailView.as_view()),

    path("seller/", SellerOrderListView.as_view()),
]