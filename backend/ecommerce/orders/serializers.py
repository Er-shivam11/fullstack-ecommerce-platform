# orders/serializers.py
from rest_framework import serializers
from .models import Order,OrderDetail
from products.models import Product,CartItem
from django.contrib.auth import get_user_model
from users.models import CustomUser
User = get_user_model()

class OrderDetailSerializer(serializers.ModelSerializer):
    product_name = serializers.ReadOnlyField(source='product.name')

    class Meta:
        model = OrderDetail
        fields = ['product', 'product_name', 'quantity', 'price']

class OrderSerializer(serializers.ModelSerializer):
    order_details = OrderDetailSerializer(many=True, source='orderdetail_set', read_only=True)

    class Meta:
        model = Order
        fields = ['id','user', 'first_name', 'last_name', 'email', 'address', 'city', 'created', 'status', 'paid', 'order_details']

class CheckoutSerializer(serializers.Serializer):
    user = serializers.PrimaryKeyRelatedField(queryset=CustomUser.objects.all(), required=False)
    first_name = serializers.CharField(max_length=50)
    last_name = serializers.CharField(max_length=50)
    email = serializers.EmailField()
    address = serializers.CharField(max_length=250)
    city = serializers.CharField(max_length=100)
    cart = serializers.ListField(
        child=serializers.DictField(
            child=serializers.IntegerField()
        )
    )

    def create_order(self, validated_data):
        cart_items = validated_data.pop('cart')
        user = self.context["request"].user  # ✅ Get the authenticated user
        user_id = user.id if user.is_authenticated else None  # ✅ Get user ID or None if unauthenticated

        print("🆔 The user ID is:", user_id)

        order = Order.objects.create(**validated_data)
        print(order)

        for item in cart_items:
            product = Product.objects.get(id=item["product_id"])
            order_detail = OrderDetail.objects.create(
                order=order,
                product=product,
                quantity=item["quantity"],
                price=product.price * item["quantity"]
            )
            print("✅ Created OrderDetail:", order_detail)

        # Empty the cart only for authenticated users
        if user and user.is_authenticated:
            CartItem.objects.filter(user=user).delete()
            print("🛒 Cart emptied for user:", user)

        return order
