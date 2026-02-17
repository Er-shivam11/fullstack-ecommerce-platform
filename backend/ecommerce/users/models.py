from django.db import models

# Create your models here.
from django.db import models
from django.contrib.auth.models import AbstractUser

# UserType Model
class UserType(models.Model):
    type_name = models.CharField(max_length=150, unique=True)
    is_active = models.BooleanField(default=True)

    def __str__(self):
        return self.type_name
    

class UserManager(models.Manager):
    def superusers(self):
        return self.filter(is_superuser=True)

    def admins(self):
        return self.filter(user_type=1)

    def sellers(self):
        return self.filter(user_type=2)

    def customers(self):
        return self.filter(user_type=3)


# Custom User Model
class CustomUser(AbstractUser):
    age = models.PositiveIntegerField(null=True, blank=True)
    user_type = models.ForeignKey(UserType, on_delete=models.SET_NULL, null=True)
    profile_image = models.ImageField(upload_to='media', null=True, blank=True)
    address = models.TextField(null=True, blank=True)
    mobile_number = models.CharField(max_length=15, null=True, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    def is_seller(self):
        return self.user_type and self.user_type.type_name == "Seller"

    def is_customer(self):
        return self.user_type and self.user_type.type_name == "Customer"

    def __str__(self):
        return self.username
    

# Seller Profile Model
class SellerProfile(models.Model):
    user = models.OneToOneField(CustomUser, on_delete=models.CASCADE, related_name='seller_profile')
    store_name = models.CharField(max_length=200, unique=True)
    bio = models.TextField(blank=True, null=True)
    store_logo = models.ImageField(upload_to='sellers/logos/', null=True, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return self.store_name
    

