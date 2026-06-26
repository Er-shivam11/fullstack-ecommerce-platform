from rest_framework.views import APIView

from rest_framework.response import Response

from rest_framework import status, generics

from rest_framework.permissions import IsAuthenticated

from django.shortcuts import get_object_or_404

from .serializers import (
    OrderSerializer,
    CheckoutSerializer
)

from .models import Order

from .services import create_order

from .permissions import IsSeller


class CheckoutView(APIView):

    permission_classes = [IsAuthenticated]

    def post(self, request):

        serializer = CheckoutSerializer(

            data=request.data
        )

        serializer.is_valid(

            raise_exception=True
        )

        order = create_order(

            user=request.user,

            validated_data=serializer.validated_data
        )

        return Response(

            {

                "order_id": order.id,

                "message": "Order placed successfully"

            },

            status=status.HTTP_201_CREATED
        )


class OrderDetailView(APIView):

    permission_classes = [IsAuthenticated]

    def get(self, request, order_id):

        order = get_object_or_404(

            Order,

            id=order_id
        )

        if order.user != request.user:

            return Response(

                {"error": "Not allowed"},

                status=403
            )

        serializer = OrderSerializer(order)

        return Response(serializer.data)


class CustomerOrderListView(generics.ListAPIView):

    serializer_class = OrderSerializer

    permission_classes = [IsAuthenticated]

    def get_queryset(self):

        return Order.objects.filter(

            user=self.request.user

        ).order_by("-created")


class SellerOrderListView(generics.ListAPIView):

    serializer_class = OrderSerializer

    permission_classes = [IsSeller]

    def get_queryset(self):

        seller = self.request.user

        return Order.objects.filter(

            order_details__product__created_by=seller

        ).distinct()