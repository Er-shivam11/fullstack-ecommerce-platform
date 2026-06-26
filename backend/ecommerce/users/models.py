from django.db import models
from django.contrib.auth.models import AbstractUser, UserManager as DjangoUserManager


class UserType(models.Model):
    type_name = models.CharField(max_length=150, unique=True)
    is_active = models.BooleanField(default=True)

    def __str__(self):
        return self.type_name


class UserManager(DjangoUserManager):

    def admins(self):
        return self.filter(user_type__type_name__iexact="admin")

    def sellers(self):
        return self.filter(user_type__type_name__iexact="seller")

    def customers(self):
        return self.filter(user_type__type_name__iexact="customer")


class CustomUser(AbstractUser):

    age = models.PositiveIntegerField(null=True, blank=True)

    user_type = models.ForeignKey(
        UserType,
        on_delete=models.SET_NULL,
        null=True,
        related_name="users",
    )

    profile_image = models.ImageField(upload_to="users/profile/", null=True, blank=True)

    address = models.TextField(null=True, blank=True)

    mobile_number = models.CharField(max_length=15, null=True, blank=True)

    created_at = models.DateTimeField(auto_now_add=True)

    updated_at = models.DateTimeField(auto_now=True)

    objects = UserManager()

    def has_role(self, role_name: str) -> bool:
        return (
            self.user_type
            and self.user_type.type_name.lower() == role_name.lower()
        )

    def __str__(self):
        return self.username


class SellerProfile(models.Model):

    user = models.OneToOneField(
        CustomUser,
        on_delete=models.CASCADE,
        related_name="seller_profile",
    )

    store_name = models.CharField(max_length=200, unique=True)

    bio = models.TextField(blank=True, null=True)

    store_logo = models.ImageField(
        upload_to="sellers/logos/",
        null=True,
        blank=True,
    )

    created_at = models.DateTimeField(auto_now_add=True)

    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return self.store_name


class UserEvent(models.Model):

    class EventType(models.TextChoices):
        SIGNUP = "SIGNUP", "Signup"
        LOGIN = "LOGIN", "Login"
        LOGOUT = "LOGOUT", "Logout"
        ROLE_CHANGED = "ROLE_CHANGED", "Role Changed"
        SELLER_PROFILE_CREATED = "SELLER_PROFILE_CREATED", "Seller Profile Created"

    user = models.ForeignKey(
        CustomUser,
        on_delete=models.CASCADE,
        related_name="events",
    )

    event_type = models.CharField(
        max_length=50,
        choices=EventType.choices,
    )

    metadata = models.JSONField(null=True, blank=True)

    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ("-created_at",)

    def __str__(self):
        return f"{self.event_type} | user_id={self.user_id}"