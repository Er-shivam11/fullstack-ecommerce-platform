from rest_framework import serializers
from .models import CustomUser  # Import your custom user model
from rest_framework import serializers
from django.contrib.auth import get_user_model
from rest_framework_simplejwt.serializers import TokenObtainPairSerializer
from rest_framework import serializers
from .models import CustomUser, UserType
from rest_framework import serializers
from rest_framework_simplejwt.tokens import RefreshToken
from rest_framework.exceptions import ValidationError
from .models import SellerProfile, CustomUser
User = get_user_model()
class CustomUserSerializer(serializers.ModelSerializer):
    class Meta:
        model = CustomUser
        fields = ['id', 'username', 'email', 'age', 'user_type', 'profile_image', 'address','mobile_number', 'created_at', 'updated_at']
        read_only_fields = ['id', 'email', 'username', 'created_at', 'updated_at']  # Prevent changing these
    def update(self, instance, validated_data):
        instance.age = validated_data.get('age', instance.age)
        instance.address = validated_data.get('address', instance.address)
        instance.mobile_number = validated_data.get('mobile_number', instance.mobile_number)
        
        if 'profile_image' in validated_data:
            instance.profile_image = validated_data['profile_image']
            
        instance.save()
        return instance




# Custom Token Serializer (to include extra fields in JWT response)
class CustomTokenObtainPairSerializer(TokenObtainPairSerializer):
    def validate(self, attrs):
        data = super().validate(attrs)
        data['username'] = self.user.username
        data['email'] = self.user.email
        # data['user_type'] = self.user.user_type.type_name if self.user.user_type else None
        return data



class SignupSerializer(serializers.ModelSerializer):
    user_type = serializers.PrimaryKeyRelatedField(
        queryset=UserType.objects.all(), write_only=True
    )  # Ensures user_type is an ID in input

    class Meta:
        model = CustomUser
        fields = ['username', 'email', 'password', 'user_type']

    def create(self, validated_data):
        user_type_instance = validated_data.pop('user_type')  # This is the `UserType` instance

        user_type_id = user_type_instance.id  # Extract the ID from the instance
        print(f"User Type ID: {user_type_id}")  # Debugging

        validated_data['user_type'] = user_type_instance  # Assign the instance back

        password = validated_data.pop('password')
        user = CustomUser.objects.create_user(**validated_data)
        user.set_password(password)
        user.save()

        return user


class LoginSerializer(serializers.Serializer):
    username=serializers.CharField(required=True)
    password=serializers.CharField(required=True,write_only=True)



class LogoutSerializer(serializers.Serializer):
    refresh = serializers.CharField()

    def validate(self, attrs):
        try:
            token = RefreshToken(attrs["refresh"])  # Ensure it's a refresh token
            return attrs
        except Exception as e:
            raise ValidationError("Invalid refresh token or expired.")

    def save(self, **kwargs):
        RefreshToken(self.validated_data["refresh"]).blacklist()

       
class SellerProfileSerializer(serializers.ModelSerializer):
    class Meta:
        model = SellerProfile
        fields = ['store_name', 'bio', 'store_logo']

    def create(self, validated_data):
        user = self.context['request'].user
        if not user.user_type or user.user_type.type_name.lower() != 'seller':
            raise serializers.ValidationError("Only sellers can create a shop.")

        if SellerProfile.objects.filter(user=user).exists():
            raise serializers.ValidationError("You have already set up a shop.")

        seller_profile = SellerProfile.objects.create(user=user, **validated_data)
        return seller_profile