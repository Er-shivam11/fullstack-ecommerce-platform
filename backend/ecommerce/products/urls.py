from django.urls import path
from .views import (
    CategoryListView,
    CategoryCreateView,
    ProductListView,
    ProductCreateView,
    ProductDetailView,
    ProductVariantListCreateView,
    CartListView,
    AddToCartView,
    RemoveFromCartView,
    WishlistListCreateView,
    BulkProductUploadView
)

urlpatterns = [

    path("categories/", CategoryListView.as_view()),
    path("categories/create/", CategoryCreateView.as_view()),

    path("products/", ProductListView.as_view()),
    path("products/create/", ProductCreateView.as_view()),
    path("products/<int:pk>/", ProductDetailView.as_view()),

    path("variants/", ProductVariantListCreateView.as_view()),

    path("cart/", CartListView.as_view()),
    path("cart/add/", AddToCartView.as_view()),
    path("cart/remove/<int:pk>/", RemoveFromCartView.as_view()),

    path("wishlist/", WishlistListCreateView.as_view()),

    path("bulk-upload/", BulkProductUploadView.as_view()),
]