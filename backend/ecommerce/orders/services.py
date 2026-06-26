from django.db import transaction
from rest_framework.exceptions import ValidationError

from .models import Order, OrderDetail, OrderEvent
from products.models import Product, CartItem


@transaction.atomic
def create_order(user, validated_data):
    cart_items = validated_data.pop("cart")

    order = Order.objects.create(
        user=user if user.is_authenticated else None,
        **validated_data
    )

    OrderEvent.objects.create(
        order=order,
        event_type="CREATED"
    )

    for item in cart_items:
        try:
            product = Product.objects.select_for_update().get(
                id=item["product_id"]
            )
        except Product.DoesNotExist:
            raise ValidationError(
                f"Product does not exist: {item['product_id']}"
            )

        if product.stock_quantity < item["quantity"]:
            raise ValidationError(
                f"Insufficient stock for {product.name}"
            )

        OrderDetail.objects.create(
            order=order,
            product=product,
            quantity=item["quantity"],
            price=product.price * item["quantity"]
        )

        # reduce stock
        product.stock_quantity -= item["quantity"]
        product.save(update_fields=["stock_quantity"])

    if user.is_authenticated:
        CartItem.objects.filter(user=user).delete()

    return order
