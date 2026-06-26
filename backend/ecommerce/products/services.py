from django.db import transaction
from .models import Product, ProductEvent, ProductPriceHistory


@transaction.atomic
def create_product(**data):

    product = Product.objects.create(**data)

    ProductEvent.objects.create(
        product=product,
        event_type=ProductEvent.EventType.CREATED
    )

    return product


@transaction.atomic
def update_product_price(product, new_price):

    if product.price != new_price:

        ProductPriceHistory.objects.create(
            product=product,
            old_price=product.price,
            new_price=new_price
        )

        product.price = new_price
        product.save(update_fields=["price"])

        ProductEvent.objects.create(
            product=product,
            event_type=ProductEvent.EventType.PRICE_UPDATED,
            metadata={"new_price": str(new_price)}
        )


@transaction.atomic
def bulk_create_products(products):

    created_products = Product.objects.bulk_create(
        products,
        batch_size=500
    )

    ProductEvent.objects.bulk_create(
        [
            ProductEvent(
                product=p,
                event_type=ProductEvent.EventType.BULK_CREATED
            )
            for p in created_products
        ]
    )