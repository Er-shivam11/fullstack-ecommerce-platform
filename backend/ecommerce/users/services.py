from django.db import transaction
from .models import CustomUser, UserEvent


@transaction.atomic
def create_user_with_event(**validated_data):

    password = validated_data.pop("password")

    user = CustomUser.objects.create(**validated_data)

    user.set_password(password)
    user.save()

    UserEvent.objects.create(
        user=user,
        event_type=UserEvent.EventType.SIGNUP
    )

    return user