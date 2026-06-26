from rest_framework import serializers
from .models import (
    Category,
    Product,
    ProductVariant,
    Tag,
    CartItem,
    Wishlist
)


class CategorySerializer(serializers.ModelSerializer):

    class Meta:
        model = Category
        fields = "__all__"


class TagSerializer(serializers.ModelSerializer):

    class Meta:
        model = Tag
        fields = "__all__"


class ProductSerializer(serializers.ModelSerializer):

    category_detail = CategorySerializer(
        source="category",
        read_only=True
    )

    image_url = serializers.SerializerMethodField()

    class Meta:
        model = Product

        fields = [
            "id",
            "name",
            "description",
            "price",
            "stock_quantity",
            "category",
            "category_detail",
            "sku",
            "tags",
            "image_url",
        ]

        read_only_fields = (
            "created_by",
        )

    def get_image_url(self, obj):
        request = self.context.get('request')
        if request and obj.image:
            return request.build_absolute_uri(obj.image.url)
        return None


class ProductVariantSerializer(serializers.ModelSerializer):

    class Meta:
        model = ProductVariant
        fields = "__all__"


class CartItemSerializer(serializers.ModelSerializer):

    product_name = serializers.CharField(source='product.name', read_only=True)
    product_price = serializers.DecimalField(source='product.price', max_digits=10, decimal_places=2, read_only=True)
    product_image_url = serializers.SerializerMethodField()

    class Meta:
        model = CartItem

        fields = "__all__"

        read_only_fields = ("user",)

    def get_product_image_url(self, obj):
        try:
            request = self.context.get('request')
            if request and obj.product.image:
                return request.build_absolute_uri(obj.product.image.url)
        except Exception:
            pass
        return None


class WishlistSerializer(serializers.ModelSerializer):

    class Meta:
        model = Wishlist
        fields = "__all__"
        read_only_fields = ("user",)