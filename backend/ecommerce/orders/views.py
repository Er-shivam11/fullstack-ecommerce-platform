# orders/views.py
from rest_framework import status
from rest_framework.response import Response
from rest_framework.views import APIView
from django.shortcuts import get_object_or_404
from .models import Order
from .serializers import OrderSerializer, CheckoutSerializer
from rest_framework import generics, permissions
class CheckoutView(APIView):
    def post(self, request):
        serializer = CheckoutSerializer(data=request.data,context={"request": request})
        print('the serializer',serializer)
        if serializer.is_valid():
            order = serializer.create_order(serializer.validated_data)
            return Response({"order_id": order.id, "message": "Order placed successfully!"}, status=status.HTTP_201_CREATED)

        print("🚨 Validation Failed:", serializer.errors)  # Debugging
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


class OrderDetailView(APIView):
    def get(self, request, order_id):
        order = get_object_or_404(Order, id=order_id)
        serializer = OrderSerializer(order)
        return Response(serializer.data)
    

class SellerOrderListView(APIView):
    permission_classes = [permissions.IsAuthenticated]  # Only logged-in sellers can access

    def get(self, request):
        seller = request.user  # Get the authenticated seller
        
        # Fetch all orders that contain products created by this seller
        seller_orders = Order.objects.filter(products__created_by=seller).distinct()
        
        serializer = OrderSerializer(seller_orders, many=True)
        return Response(serializer.data)