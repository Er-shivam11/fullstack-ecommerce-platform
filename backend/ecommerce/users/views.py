from django.contrib.auth import authenticate, get_user_model
from rest_framework import status, generics
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework_simplejwt.tokens import RefreshToken

from .models import UserEvent
from .serializers import (
    SignupSerializer,
    LoginSerializer,
    LogoutSerializer,
    CustomUserSerializer,
    SellerProfileSerializer
)

from .permissions import IsSeller

User = get_user_model()


class SignupView(generics.CreateAPIView):

    queryset = User.objects.all()

    serializer_class = SignupSerializer

    permission_classes = [AllowAny]


class LoginView(APIView):

    permission_classes = [AllowAny]

    def post(self, request):

        serializer = LoginSerializer(data=request.data)

        serializer.is_valid(raise_exception=True)

        user = authenticate(
            username=serializer.validated_data["username"],
            password=serializer.validated_data["password"],
        )

        if not user:

            return Response(
                {"error": "Invalid credentials"},
                status=status.HTTP_401_UNAUTHORIZED,
            )

        refresh = RefreshToken.for_user(user)

        UserEvent.objects.create(
            user=user,
            event_type=UserEvent.EventType.LOGIN,
            metadata={
                "ip": request.META.get("REMOTE_ADDR"),
                "user_agent": request.META.get("HTTP_USER_AGENT"),
            },
        )

        return Response(
            {
                "refresh": str(refresh),
                "access": str(refresh.access_token),
                "user": CustomUserSerializer(user).data,
            }
        )


class LogoutView(APIView):

    permission_classes = [IsAuthenticated]

    def post(self, request):

        serializer = LogoutSerializer(data=request.data)

        serializer.is_valid(raise_exception=True)

        serializer.save()

        UserEvent.objects.create(
            user=request.user,
            event_type=UserEvent.EventType.LOGOUT,
        )

        return Response(
            {"message": "Logged out"},
            status=status.HTTP_200_OK,
        )


class UserProfileView(APIView):

    permission_classes = [IsAuthenticated]

    def get(self, request):

        return Response(
            CustomUserSerializer(request.user).data
        )

    def patch(self, request):

        serializer = CustomUserSerializer(
            request.user,
            data=request.data,
            partial=True,
        )

        serializer.is_valid(raise_exception=True)

        serializer.save()

        return Response(serializer.data)


class ShopSetupView(APIView):

    permission_classes = [IsAuthenticated, IsSeller]

    def post(self, request):

        serializer = SellerProfileSerializer(
            data=request.data,
            context={"request": request},
        )

        serializer.is_valid(raise_exception=True)

        seller_profile = serializer.save()

        UserEvent.objects.create(
            user=request.user,
            event_type=UserEvent.EventType.SELLER_PROFILE_CREATED,
            metadata={"store_name": seller_profile.store_name},
        )

        return Response(
            SellerProfileSerializer(seller_profile).data,
            status=status.HTTP_201_CREATED,
        )

    def get(self, request):

        if not hasattr(request.user, "seller_profile"):

            return Response(
                {"detail": "No shop found"},
                status=status.HTTP_404_NOT_FOUND,
            )

        return Response(
            SellerProfileSerializer(
                request.user.seller_profile
            ).data
        )