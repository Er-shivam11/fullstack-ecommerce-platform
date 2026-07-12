# Generated migration to rename date_added to created_at

from django.db import migrations


class Migration(migrations.Migration):

    dependencies = [
        ('products', '0007_productevent_productpricehistory_and_more'),
    ]

    operations = [
        migrations.RenameField(
            model_name='cartitem',
            old_name='date_added',
            new_name='created_at',
        ),
    ]
