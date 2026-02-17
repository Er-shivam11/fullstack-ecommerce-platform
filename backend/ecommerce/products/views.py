from rest_framework import generics, permissions
from .models import Category, Product, ProductVariant, CartItem, Wishlist
from .serializers import (
    CategorySerializer, ProductSerializer, ProductVariantSerializer,
    CartItemSerializer, WishlistSerializer
)
from rest_framework.permissions import IsAuthenticated

from rest_framework import status, permissions
from rest_framework.response import Response
from rest_framework.views import APIView
from .models import Product, Category
from users.models import CustomUser
from .serializers import ProductSerializer
import os
import shutil
import csv
import io
from django.conf import settings

import random
import string



# Category Views
class CategoryListCreateView(generics.ListCreateAPIView):
    queryset = Category.objects.all()
    serializer_class = CategorySerializer
    permission_classes = [permissions.AllowAny]  # Public access

class CategoryDetailView(generics.RetrieveUpdateDestroyAPIView):
    queryset = Category.objects.all()
    serializer_class = CategorySerializer
    permission_classes = [permissions.AllowAny]

class SellerCategoryListCreateView(generics.ListCreateAPIView):
    queryset = Category.objects.all()
    serializer_class = CategorySerializer
    permission_classes = [permissions.AllowAny]  # Only logged-in users

    def get_queryset(self):
        user = self.request.user
        if user.is_authenticated and user.usertype == "Seller":  # Ensure `is_seller` exists in your user model
            return Category.objects.all()
        return Category.objects.none()
    
class SellerCategoryManageView(generics.RetrieveUpdateDestroyAPIView):
    queryset = Category.objects.all()
    serializer_class = CategorySerializer
    permission_classes = [permissions.AllowAny]

    def get_queryset(self):
        user = self.request.user
        if user.is_authenticated and user.usertype == "Seller":
            return Category.objects.all()
        return Category.objects.none()  # Non-sellers cannot modify


# Product Views
class ProductListCreateView(generics.ListCreateAPIView):
    serializer_class = ProductSerializer
    permission_classes = [permissions.AllowAny]

    def get_queryset(self):
        """
        Centralized read logic.
        Easy to extend later:
        - public products
        - seller products
        - filtering
        """
        return Product.objects.all()

    def perform_create(self, serializer):
        """
        Single responsibility:
        creation rules live here.
        """
        serializer.save(created_by=self.request.user)


    # def get_queryset(self):
    #     user = self.request.user
    #     if user.is_staff:
    #         return Product.objects.all()
    #     return Product.objects.filter(created_by=user)

    # def perform_create(self, serializer):
    #     serializer.save(created_by=self.request.user)
    

class ProductDetailView(generics.RetrieveUpdateDestroyAPIView):
    queryset = Product.objects.all()
    serializer_class = ProductSerializer
    permission_classes = [permissions.AllowAny]

# Product Variant Views
class ProductVariantListCreateView(generics.ListCreateAPIView):
    queryset = ProductVariant.objects.all()
    serializer_class = ProductVariantSerializer
    permission_classes = [permissions.AllowAny]

# Get Cart Items
class CartListView(generics.ListAPIView):
    serializer_class = CartItemSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return CartItem.objects.filter(user=self.request.user)

# Add Item to Cart
class AddToCartView(APIView):
    permission_classes = [IsAuthenticated]
    
    def post(self, request):
        product_id = request.data.get("product")
        quantity = request.data.get("quantity", 1)
        
        try:
            product = Product.objects.get(id=product_id)
        except Product.DoesNotExist:
            return Response({"error": "Product not found"}, status=status.HTTP_404_NOT_FOUND)
        
        cart_item, created = CartItem.objects.get_or_create(
            user=request.user, product=product, defaults={"quantity": quantity}
        )
        
        if not created:
            cart_item.quantity += int(quantity)
            cart_item.save()
        
        return Response(CartItemSerializer(cart_item).data, status=status.HTTP_201_CREATED)

# Update Cart Item Quantity
class UpdateCartItemView(APIView):
    permission_classes = [IsAuthenticated]
    
    def patch(self, request, pk):
        try:
            cart_item = CartItem.objects.get(id=pk, user=request.user)
        except CartItem.DoesNotExist:
            return Response({"error": "Cart item not found"}, status=status.HTTP_404_NOT_FOUND)
        
        quantity = request.data.get("quantity")
        if quantity is not None and int(quantity) > 0:
            cart_item.quantity = int(quantity)
            cart_item.save()
            return Response(CartItemSerializer(cart_item).data, status=status.HTTP_200_OK)
        
        return Response({"error": "Invalid quantity"}, status=status.HTTP_400_BAD_REQUEST)

# Remove Item from Cart
class RemoveFromCartView(APIView):
    permission_classes = [IsAuthenticated]
    
    def delete(self, request, pk):
        try:
            cart_item = CartItem.objects.get(id=pk, user=request.user)
            cart_item.delete()
            return Response({"message": "Item removed from cart"}, status=status.HTTP_204_NO_CONTENT)
        except CartItem.DoesNotExist:
            return Response({"error": "Cart item not found"}, status=status.HTTP_404_NOT_FOUND)

# Wishlist Views
class WishlistListCreateView(generics.ListCreateAPIView):
    queryset = Wishlist.objects.all()
    serializer_class = WishlistSerializer
    permission_classes = [permissions.IsAuthenticated]



from django.contrib.auth import get_user_model

User = get_user_model()

def generate_random_string(length=5):
    characters = string.ascii_uppercase + string.digits  # Letters and digits
    return ''.join(random.choice(characters) for _ in range(length))

class BulkProductUploadView(APIView):
    permission_classes = [permissions.AllowAny]
    
    def post(self, request, *args, **kwargs):
        csv_file = request.FILES.get("file")
        print(csv_file)

        if not csv_file:
            return Response({"error": "No file uploaded"}, status=status.HTTP_400_BAD_REQUEST)

        if not csv_file.name.endswith(".csv"):
            return Response({"error": "Invalid file format. Please upload a CSV file."}, status=status.HTTP_400_BAD_REQUEST)

        try:
            decoded_file = io.StringIO(csv_file.read().decode("utf-8-sig"))  # Using utf-8-sig to handle BOM
            reader = csv.DictReader(decoded_file)


            products = []
            media_root = settings.MEDIA_ROOT
            target_folder = os.path.join(media_root, "product_images")
            print(target_folder)
            os.makedirs(target_folder, exist_ok=True)  # Ensure target folder exists

            for row in reader:
                print(row,'row')
                # Validate and fetch category
                category_id = row.get('category_id', '').strip()
                if not category_id.isdigit():
                    return Response({'error': f"Invalid category_id: {category_id}"}, status=status.HTTP_400_BAD_REQUEST)
                category = Category.objects.get(id=int(category_id))

                # Validate and fetch user (created_by)
                created_by_id = row.get('created_by_id', '').strip()
                print(created_by_id)
                if not created_by_id.isdigit():
                    return Response({'error': f"Invalid created_by_id: {created_by_id}"}, status=status.HTTP_400_BAD_REQUEST)
                created_by = CustomUser.objects.get(id=int(created_by_id))

                # Generate SKU
                random_string = generate_random_string(5)  # Generate 5-character random alphanumeric string
                sku = f"SKU{created_by_id}{random_string}"  # Combine SKU, created_by_id, and random string

                # Handling Image Upload
                image_name = row["image"].strip()
                print(image_name,'image anme')  # Expecting 'b1.jpg' format


                # uploaded_image = request.FILES.get(image_name)  # Frontend should send images as files
                # print(uploaded_image)


                if image_name:
                    image_path = os.path.join(target_folder, image_name)
                    print(image_path)
                    # with open(image_path, "wb+") as destination:
                    #     for chunk in uploaded_image.chunks():
                    #         destination.write(chunk)

                    # Save relative path in DB
                    django_image_path = f"product_images/{image_name}"
                    print(django_image_path)
                else:
                    return Response({"error": f"Image {image_name} not uploaded"}, status=status.HTTP_400_BAD_REQUEST)

                # Create Product instance
                product = Product(
                    name=row["name"].strip(),
                    description=row["description"].strip(),
                    price=float(row["price"]),
                    stock_quantity=int(row["stock_quantity"]),
                    category=category,
                    created_by=created_by,
                    image=django_image_path,  # Store relative path
                    sku=sku
                )
                products.append(product)

            # Bulk Create
            Product.objects.bulk_create(products)
            return Response({"message": "Products uploaded successfully"}, status=status.HTTP_201_CREATED)

        except Exception as e:
            return Response({"error": str(e)}, status=status.HTTP_400_BAD_REQUEST)
