from rest_framework import serializers

from .models import (
    Order,
    OrderDetail
)


class OrderDetailSerializer(serializers.ModelSerializer):

    product_name = serializers.ReadOnlyField(
        source="product.name"
    )

    class Meta:

        model = OrderDetail

        fields = [
            "product",
            "product_name",
            "quantity",
            "price",
        ]


class OrderSerializer(serializers.ModelSerializer):

    order_details = OrderDetailSerializer(
        many=True,
        read_only=True
    )

    class Meta:

        model = Order

        fields = [
            "id",
            "user",
            "first_name",
            "last_name",
            "email",
            "address",
            "city",
            "status",
            "payment_status",
            "created",
            "order_details",
        ]


class CheckoutSerializer(serializers.Serializer):

    first_name = serializers.CharField(max_length=50)

    last_name = serializers.CharField(max_length=50)

    email = serializers.EmailField()

    address = serializers.CharField(max_length=250)

    city = serializers.CharField(max_length=100)

    cart = serializers.ListField(
        child=serializers.DictField()
    )