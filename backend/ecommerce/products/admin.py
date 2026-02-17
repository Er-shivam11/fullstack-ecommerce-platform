from django.contrib import admin

# Register your models here.
from django.contrib import admin
from .models import Product, Category, ProductVariant, Tag, CartItem, Wishlist

admin.site.register(Product)
admin.site.register(Category)
admin.site.register(ProductVariant)
admin.site.register(Tag)
admin.site.register(CartItem)
admin.site.register(Wishlist)
