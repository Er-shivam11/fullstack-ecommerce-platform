import uuid
from django.db import transaction
from .models import Payment

class PaymentService:

    @staticmethod
    @transaction.atomic
    def initiate_payment(*, user, order, amount, method):
        """
        Creates a payment entry in PENDING state
        """

        payment = Payment.objects.create(
            user=user,
            order=order,
            amount=amount,
            method=method,
            status=Payment.STATUS_PENDING
        )

        return payment

    @staticmethod
    @transaction.atomic
    def mark_success(*, payment: Payment):
        """
        Mark payment as successful
        """

        payment.status = Payment.STATUS_SUCCESS
        payment.transaction_id = str(uuid.uuid4())
        payment.save(update_fields=["status", "transaction_id"])

        # 🔗 Sync with order
        order = payment.order
        order.status = "PAID"
        order.save(update_fields=["status"])

        return payment

    @staticmethod
    @transaction.atomic
    def mark_failed(*, payment: Payment, reason: str):
        """
        Mark payment as failed
        """

        payment.status = Payment.STATUS_FAILED
        payment.failure_reason = reason
        payment.save(update_fields=["status", "failure_reason"])

        return payment
