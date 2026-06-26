from django.db import models
from users.models import CustomUser


class Category(models.Model):
    name = models.CharField(max_length=100, unique=True)

    def __str__(self):
        return self.name


class Tag(models.Model):
    name = models.CharField(max_length=100, unique=True)

    def __str__(self):
        return self.name


class Product(models.Model):
    name = models.CharField(max_length=200)

    description = models.TextField()

    price = models.DecimalField(max_digits=10, decimal_places=2)

    stock_quantity = models.PositiveIntegerField(default=0)

    category = models.ForeignKey(
        Category,
        on_delete=models.PROTECT
    )

    created_by = models.ForeignKey(
        CustomUser,
        on_delete=models.CASCADE,
        related_name="products"
    )

    image = models.ImageField(
        upload_to="products/",
        blank=True,
        null=True
    )

    sku = models.CharField(
        max_length=255,
        unique=True
    )

    tags = models.ManyToManyField(
        Tag,
        blank=True
    )

    created_at = models.DateTimeField(
        auto_now_add=True
    )

    updated_at = models.DateTimeField(
        auto_now=True
    )

    class Meta:
        indexes = [
            models.Index(fields=["category"]),
            models.Index(fields=["created_by"]),
        ]

    def __str__(self):
        return self.name


class ProductVariant(models.Model):

    product = models.ForeignKey(
        Product,
        on_delete=models.CASCADE,
        related_name="variants"
    )

    name = models.CharField(max_length=100)

    value = models.CharField(max_length=100)

    price = models.DecimalField(max_digits=10, decimal_places=2)

    stock_quantity = models.PositiveIntegerField(default=0)

    def __str__(self):
        return f"{self.product.name} - {self.name}: {self.value}"


class CartItem(models.Model):

    user = models.ForeignKey(
        CustomUser,
        on_delete=models.CASCADE
    )

    product = models.ForeignKey(
        Product,
        on_delete=models.CASCADE
    )

    quantity = models.PositiveIntegerField(default=1)

    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        unique_together = ("user", "product")

        indexes = [
            models.Index(fields=["user"]),
        ]

    def __str__(self):
        return f"{self.quantity} x {self.product.name}"


class Wishlist(models.Model):

    user = models.ForeignKey(
        CustomUser,
        on_delete=models.CASCADE
    )

    product = models.ForeignKey(
        Product,
        on_delete=models.CASCADE
    )

    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        unique_together = ("user", "product")

    def __str__(self):
        return f"{self.user.username} - {self.product.name}"


class ProductEvent(models.Model):

    class EventType(models.TextChoices):
        CREATED = "CREATED"
        PRICE_UPDATED = "PRICE_UPDATED"
        STOCK_UPDATED = "STOCK_UPDATED"
        BULK_CREATED = "BULK_CREATED"

    product = models.ForeignKey(
        Product,
        on_delete=models.CASCADE,
        related_name="events"
    )

    event_type = models.CharField(
        max_length=50,
        choices=EventType.choices
    )

    metadata = models.JSONField(null=True, blank=True)

    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ("-created_at",)


class ProductPriceHistory(models.Model):

    product = models.ForeignKey(
        Product,
        on_delete=models.CASCADE,
        related_name="price_history"
    )

    old_price = models.DecimalField(max_digits=10, decimal_places=2)

    new_price = models.DecimalField(max_digits=10, decimal_places=2)

    changed_at = models.DateTimeField(auto_now_add=True)