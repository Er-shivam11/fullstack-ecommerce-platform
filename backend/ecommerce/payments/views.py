from django.shortcuts import render

# Create your views here.
from rest_framework import status
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated

from .serializers import (
    PaymentCreateSerializer,
    PaymentSerializer
)
from .services import PaymentService
from .models import Payment


class InitiatePaymentView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request):
        serializer = PaymentCreateSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        payment = PaymentService.initiate_payment(
            user=request.user,
            order=serializer.validated_data["order"],
            amount=serializer.validated_data["amount"],
            method=serializer.validated_data["method"],
        )

        return Response(
            PaymentSerializer(payment).data,
            status=status.HTTP_201_CREATED
        )


class PaymentSuccessView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request, payment_id):
        payment = Payment.objects.get(
            id=payment_id,
            user=request.user
        )

        PaymentService.mark_success(payment=payment)

        return Response(
            PaymentSerializer(payment).data,
            status=status.HTTP_200_OK
        )


class PaymentFailedView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request, payment_id):
        reason = request.data.get("reason", "Payment failed")

        payment = Payment.objects.get(
            id=payment_id,
            user=request.user
        )

        PaymentService.mark_failed(
            payment=payment,
            reason=reason
        )

        return Response(
            PaymentSerializer(payment).data,
            status=status.HTTP_200_OK
        )
