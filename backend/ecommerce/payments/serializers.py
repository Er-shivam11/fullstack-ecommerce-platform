from rest_framework import serializers
from .models import Payment

class PaymentCreateSerializer(serializers.ModelSerializer):
    class Meta:
        model = Payment
        fields = [
            "order",
            "amount",
            "method"
        ]

    def validate(self, data):
        order = data["order"]

        if hasattr(order, "payment"):
            raise serializers.ValidationError(
                "Payment already exists for this order"
            )

        if order.total_amount != data["amount"]:
            raise serializers.ValidationError(
                "Payment amount does not match order amount"
            )

        return data


class PaymentSerializer(serializers.ModelSerializer):
    class Meta:
        model = Payment
        fields = "__all__"
