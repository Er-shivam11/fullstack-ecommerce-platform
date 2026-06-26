from django.urls import path
from .views import (
    InitiatePaymentView,
    PaymentSuccessView,
    PaymentFailedView
)

urlpatterns = [
    path("initiate/", InitiatePaymentView.as_view(), name="payment-initiate"),
    path("<int:payment_id>/success/", PaymentSuccessView.as_view(), name="payment-success"),
    path("<int:payment_id>/failed/", PaymentFailedView.as_view(), name="payment-failed"),
]
