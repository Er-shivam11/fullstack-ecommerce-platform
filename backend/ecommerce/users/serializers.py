from rest_framework import serializers
from django.contrib.auth import get_user_model
from django.contrib.auth.password_validation import validate_password
from rest_framework_simplejwt.tokens import RefreshToken

from .models import CustomUser, UserType, SellerProfile
from .services import create_user_with_event

User = get_user_model()


class CustomUserSerializer(serializers.ModelSerializer):

    class Meta:
        model = CustomUser

        fields = [
            "id",
            "username",
            "email",
            "age",
            "user_type",
            "profile_image",
            "address",
            "mobile_number",
            "created_at",
            "updated_at",
        ]

        read_only_fields = [
            "id",
            "username",
            "email",
            "created_at",
            "updated_at",
        ]


class SignupSerializer(serializers.ModelSerializer):

    user_type = serializers.PrimaryKeyRelatedField(
        queryset=UserType.objects.all()
    )

    class Meta:
        model = CustomUser

        fields = [
            "username",
            "email",
            "password",
            "user_type",
        ]

        extra_kwargs = {
            "password": {"write_only": True}
        }

    def validate_password(self, value):

        validate_password(value)

        return value

    def validate_user_type(self, value):

        if value.type_name.lower() == "admin":
            raise serializers.ValidationError(
                "Admin signup is not allowed."
            )

        return value

    def create(self, validated_data):

        return create_user_with_event(**validated_data)


class LoginSerializer(serializers.Serializer):

    username = serializers.CharField()

    password = serializers.CharField(write_only=True)


class LogoutSerializer(serializers.Serializer):

    refresh = serializers.CharField()

    def save(self):

        refresh_token = self.validated_data["refresh"]

        token = RefreshToken(refresh_token)

        token.blacklist()


class SellerProfileSerializer(serializers.ModelSerializer):

    class Meta:
        model = SellerProfile

        fields = [
            "store_name",
            "bio",
            "store_logo",
        ]

    def create(self, validated_data):

        user = self.context["request"].user

        if not user.has_role("seller"):
            raise serializers.ValidationError(
                "Only sellers can create a shop."
            )

        if hasattr(user, "seller_profile"):
            raise serializers.ValidationError(
                "Seller profile already exists."
            )

        return SellerProfile.objects.create(
            user=user,
            **validated_data
        )