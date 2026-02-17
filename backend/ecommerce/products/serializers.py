from rest_framework import serializers
from .models import Category, Product, ProductVariant, Tag, CartItem, Wishlist

# Category Serializer
class CategorySerializer(serializers.ModelSerializer):
    class Meta:
        model = Category
        fields = '__all__'

# Product Serializer
class ProductSerializer(serializers.ModelSerializer):
    category = serializers.PrimaryKeyRelatedField(
        queryset=Category.objects.all()
    )
    category_detail = CategorySerializer(source="category", read_only=True)

    class Meta:
        model = Product
        fields = '__all__'


# Product Variant Serializer
class ProductVariantSerializer(serializers.ModelSerializer):
    class Meta:
        model = ProductVariant
        fields = '__all__'

# Tag Serializer
class TagSerializer(serializers.ModelSerializer):
    class Meta:
        model = Tag
        fields = '__all__'

# Cart Item Serializer
class CartItemSerializer(serializers.ModelSerializer):
    product = ProductSerializer(read_only=True)  # Avoid unnecessary nested writes

    class Meta:
        model = CartItem
        fields = '__all__'
        extra_kwargs = {'user': {'read_only': True}}  # Prevent manual user assignment


# Wishlist Serializer
class WishlistSerializer(serializers.ModelSerializer):
    products = ProductSerializer(many=True)

    class Meta:
        model = Wishlist
        fields = '__all__'
