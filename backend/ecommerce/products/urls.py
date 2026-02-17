from django.urls import path
from .views import (
    CategoryListCreateView, CategoryDetailView, ProductListCreateView,
    ProductDetailView, ProductVariantListCreateView, CartListView,
AddToCartView,
UpdateCartItemView,
RemoveFromCartView,WishlistListCreateView,BulkProductUploadView,SellerCategoryListCreateView,SellerCategoryManageView
)

urlpatterns = [
    # Categories
    path('categories/', CategoryListCreateView.as_view(), name='category-list'),
    path('categories/<int:pk>/', CategoryDetailView.as_view(), name='category-detail'),
    path('seller/categories/', SellerCategoryListCreateView.as_view(), name='seller-category-list'),
    path('seller/categories/manage/<int:pk>/', SellerCategoryManageView.as_view(), name='seller-category-manage'),



    # Products
    path('products/', ProductListCreateView.as_view(), name='product-list'),
    path('products/<int:pk>/', ProductDetailView.as_view(), name='product-detail'),

    # Product Variants
    path('product-variants/', ProductVariantListCreateView.as_view(), name='product-variant-list'),

    # Cart
    path('cart/', CartListView.as_view(), name='cart-list'),
    path('cart/add', AddToCartView.as_view(), name='add-cart'),
    path('cart/update/<int:pk>/', UpdateCartItemView.as_view(), name='cart-update'),
    path('cart/remove/<int:pk>/', RemoveFromCartView.as_view(), name='cart-remove'),


    # Wishlist
    path('wishlist/', WishlistListCreateView.as_view(), name='wishlist-list'),

path('bulk-upload/', BulkProductUploadView.as_view(), name='bulk-product-upload'),  # New API
]
