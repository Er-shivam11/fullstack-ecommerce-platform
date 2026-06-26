from rest_framework import generics, status
from rest_framework.response import Response
from rest_framework.views import APIView
from rest_framework.permissions import AllowAny, IsAuthenticated

from django.db import transaction
import logging

logger = logging.getLogger(__name__)

from .models import (
    Category,
    Product,
    ProductVariant,
    CartItem,
    Wishlist
)

from .serializers import (
    CategorySerializer,
    ProductSerializer,
    ProductVariantSerializer,
    CartItemSerializer,
    WishlistSerializer
)

from .services import (
    create_product,
    update_product_price,
    bulk_create_products
)

from .permissions import IsSeller, IsProductOwner


# ------------------------
# Category Views
# ------------------------

class CategoryListView(generics.ListAPIView):

    queryset = Category.objects.all()

    serializer_class = CategorySerializer

    permission_classes = [AllowAny]


class CategoryCreateView(generics.CreateAPIView):

    serializer_class = CategorySerializer

    permission_classes = [IsSeller]


# ------------------------
# Product Views
# ------------------------

class ProductListView(generics.ListAPIView):

    queryset = Product.objects.all()

    serializer_class = ProductSerializer

    permission_classes = [AllowAny]


class ProductCreateView(generics.CreateAPIView):

    serializer_class = ProductSerializer

    permission_classes = [IsAuthenticated, IsSeller]

    def perform_create(self, serializer):

        create_product(
            **serializer.validated_data,
            created_by=self.request.user
        )


class ProductDetailView(generics.RetrieveAPIView):

    queryset = Product.objects.all()

    serializer_class = ProductSerializer

    permission_classes = [AllowAny]


# ------------------------
# Product Variant
# ------------------------

class ProductVariantListCreateView(generics.ListCreateAPIView):

    queryset = ProductVariant.objects.all()

    serializer_class = ProductVariantSerializer

    permission_classes = [IsAuthenticated]


# ------------------------
# Cart
# ------------------------

class CartListView(generics.ListAPIView):

    serializer_class = CartItemSerializer

    permission_classes = [IsAuthenticated]

    def get_queryset(self):

        return CartItem.objects.filter(
            user=self.request.user
        )


class AddToCartView(APIView):

    permission_classes = [IsAuthenticated]

    def post(self, request):
        try:
            product_id = request.data.get("product")
            quantity = request.data.get("quantity", 1)

            if product_id is None:
                return Response({"error": "Product is required"}, status=400)

            quantity = int(quantity)

            if quantity <= 0:
                return Response({"error": "Quantity must be positive"}, status=400)

            product = Product.objects.get(id=product_id)

            cart_item, created = CartItem.objects.get_or_create(
                user=request.user,
                product=product,
                defaults={"quantity": quantity}
            )

            if not created:
                cart_item.quantity = cart_item.quantity + quantity
                cart_item.save()

            try:
                serializer = CartItemSerializer(cart_item, context={'request': request})
                return Response(
                    serializer.data,
                    status=status.HTTP_201_CREATED
                )
            except Exception as serialize_error:
                logger.error(f"Serializer error: {str(serialize_error)}", exc_info=True)
                return Response(
                    {"error": f"Serialization failed: {str(serialize_error)}"}, 
                    status=500
                )

        except ValueError as ve:
            logger.warning(f"ValueError in add_to_cart: {str(ve)}")
            return Response({"error": "Invalid quantity format"}, status=400)

        except Product.DoesNotExist:
            return Response({"error": "Product not found"}, status=404)

        except Exception as e:
            logger.error(f"Unexpected error in add_to_cart: {str(e)}", exc_info=True)
            return Response({"error": f"Error: {str(e)}"}, status=500)


class RemoveFromCartView(APIView):

    permission_classes = [IsAuthenticated]

    def delete(self, request, pk):

        try:

            CartItem.objects.get(
                id=pk,
                user=request.user
            ).delete()

            return Response(status=204)

        except CartItem.DoesNotExist:

            return Response(
                {"error": "Cart item not found"},
                status=404
            )


# ------------------------
# Wishlist
# ------------------------

class WishlistListCreateView(generics.ListCreateAPIView):

    serializer_class = WishlistSerializer

    permission_classes = [IsAuthenticated]

    def get_queryset(self):

        return Wishlist.objects.filter(
            user=self.request.user
        )

    def perform_create(self, serializer):

        serializer.save(user=self.request.user)


# ------------------------
# Bulk Upload
# ------------------------

class BulkProductUploadView(APIView):

    permission_classes = [IsAuthenticated, IsSeller]

    @transaction.atomic
    def post(self, request):

        csv_file = request.FILES.get("file")

        if not csv_file:
            return Response(
                {"error": "CSV file required"},
                status=400
            )

        import csv, io

        decoded = io.StringIO(
            csv_file.read().decode("utf-8-sig")
        )

        reader = csv.DictReader(decoded)

        products = []

        for row in reader:

            product = Product(
                name=row["name"],
                description=row["description"],
                price=row["price"],
                stock_quantity=row["stock_quantity"],
                category_id=row["category_id"],
                created_by=request.user,
                sku=row["sku"],
            )

            products.append(product)

        bulk_create_products(products)

        return Response(
            {"message": "Products uploaded successfully"}
        )