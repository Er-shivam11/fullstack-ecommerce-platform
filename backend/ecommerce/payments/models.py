from django.db import models

# Create your models here.
from django.db import models
from django.conf import settings

class Payment(models.Model):
    """
    One payment per order (can be extended later for retries/refunds)
    """

    STATUS_PENDING = "PENDING"
    STATUS_SUCCESS = "SUCCESS"
    STATUS_FAILED = "FAILED"

    STATUS_CHOICES = [
        (STATUS_PENDING, "Pending"),
        (STATUS_SUCCESS, "Success"),
        (STATUS_FAILED, "Failed"),
    ]

    METHOD_UPI = "UPI"
    METHOD_CARD = "CARD"
    METHOD_NETBANKING = "NETBANKING"
    METHOD_COD = "COD"

    METHOD_CHOICES = [
        (METHOD_UPI, "UPI"),
        (METHOD_CARD, "Card"),
        (METHOD_NETBANKING, "Net Banking"),
        (METHOD_COD, "Cash on Delivery"),
    ]

    user = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="payments"
    )

    order = models.OneToOneField(
        "orders.Order",
        on_delete=models.CASCADE,
        related_name="payment"
    )

    amount = models.DecimalField(max_digits=10, decimal_places=2)

    method = models.CharField(
        max_length=20,
        choices=METHOD_CHOICES
    )

    status = models.CharField(
        max_length=20,
        choices=STATUS_CHOICES,
        default=STATUS_PENDING
    )

    transaction_id = models.CharField(
        max_length=100,
        blank=True,
        null=True,
        unique=True
    )

    failure_reason = models.TextField(blank=True, null=True)

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        db_table = "payments"
        ordering = ["-created_at"]

    def __str__(self):
        return f"Payment {self.id} | Order {self.order_id} | {self.status}"
