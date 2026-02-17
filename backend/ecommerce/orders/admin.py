# orders/admin.py

from django.contrib import admin

# Register your models here.
from django.contrib import admin
from .models import Order, OrderDetail, ShippingAddress, OrderTracking

admin.site.register(Order)
admin.site.register(OrderDetail)
admin.site.register(ShippingAddress)
admin.site.register(OrderTracking)
