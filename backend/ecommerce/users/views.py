from rest_framework.generics import CreateAPIView
from rest_framework_simplejwt.views import TokenObtainPairView
from .serializers import SignupSerializer, LogoutSerializer,CustomUserSerializer
from django.contrib.auth import get_user_model
from rest_framework.permissions import AllowAny
from django.contrib.auth import authenticate
from rest_framework_simplejwt.tokens import RefreshToken
from rest_framework import status
from rest_framework.views import APIView
from rest_framework.permissions import IsAuthenticated
from rest_framework import generics, permissions
from rest_framework.response import Response
from rest_framework.views import APIView
from .models import SellerProfile
from .serializers import SellerProfileSerializer
from rest_framework.exceptions import PermissionDenied
from .serializers import CustomUserSerializer
from .permissions import IsAdminOrSuperUser
from utils.email_service import send_email_async
User = get_user_model()

# ✅ User Signup API
from rest_framework.generics import CreateAPIView
from rest_framework.permissions import AllowAny
# from .models import User
from .serializers import SignupSerializer
from utils.email_service import send_email_async

class SignupView(CreateAPIView):
    queryset = User.objects.all()
    serializer_class = SignupSerializer
    permission_classes = [AllowAny]

    def perform_create(self, serializer):
        user = serializer.save()  # Save the user and get the instance

        # Now send welcome email
        subject = "Welcome to Lux-Mart!"
        message = "Thank you for registering. Enjoy shopping with us!"
        recipient_list = [user.email]

        send_email_async(subject, message, recipient_list)





class LoginView(APIView):
    permission_classes = [AllowAny]
    def post(self, request):
        # Get the credentials from the request
        username = request.data.get('username')
        password = request.data.get('password')

        # Authenticate the user
        user = authenticate(username=username, password=password)
        
        if user is not None:
            # Issue JWT tokens
            refresh = RefreshToken.for_user(user)
            user_serializer = CustomUserSerializer(user)

            # Return tokens and user info
            return Response({
                'refresh': str(refresh),
                'access': str(refresh.access_token),
                'user': user_serializer.data  # Return user data as well
            }, status=status.HTTP_200_OK)
        else:
            return Response({'error': 'Invalid username or password'}, status=status.HTTP_401_UNAUTHORIZED)

    def get(self, request):
        # Return 405 Method Not Allowed for GET requests
        return Response({'error': 'Method "GET" not allowed for login'}, status=status.HTTP_405_METHOD_NOT_ALLOWED)





from rest_framework.permissions import AllowAny

class LogoutView(APIView):
    permission_classes = [AllowAny]  # Allow logout even if the access token is expired

    def post(self, request):
        serializer = LogoutSerializer(data=request.data)
        if serializer.is_valid():
            try:
                serializer.save()
                return Response({"message": "Logout successful"}, status=status.HTTP_205_RESET_CONTENT)
            except Exception as e:
                return Response({"error": str(e)}, status=status.HTTP_400_BAD_REQUEST)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

class UserProfileView(APIView):
    permission_classes = [IsAuthenticated]  # Only allow authenticated users

    def get(self, request):
        user_serializer = CustomUserSerializer(request.user)
        return Response(user_serializer.data, status=status.HTTP_200_OK)

    def put(self, request):
        user = request.user
        serializer = CustomUserSerializer(user, data=request.data, partial=True)  # Allow partial updates
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_200_OK)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
    



class ShopSetupView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def post(self, request, *args, **kwargs):
        if hasattr(request.user, 'seller_profile'):
            return Response({"message": "Shop already exists!"}, status=400)

        serializer = SellerProfileSerializer(data=request.data, context={"request": request})
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=201)
        return Response(serializer.errors, status=400)

    def get(self, request, *args, **kwargs):
        if not hasattr(request.user, 'seller_profile'):
            return Response({"message": "No shop found. Please set up a shop."}, status=404)
        
        serializer = SellerProfileSerializer(request.user.seller_profile)
        return Response(serializer.data, status=200)



class IsAdminUser(permissions.BasePermission):
    def has_permission(self, request, view):
        return request.user.is_authenticated and request.user.is_superuser

class UserListCreateView(generics.ListCreateAPIView):
    queryset = User.objects.all()
    serializer_class = CustomUserSerializer
    permission_classes = [IsAdminOrSuperUser]  # ✅ Restrict to admin/superuser only
    def get_queryset(self):
        user = self.request.user

        if user.is_superuser:
            # Superuser sees all users except himself
            return User.objects.exclude(id=user.id)

        elif user.user_type and user.user_type.id == 1:
            # Admin sees only sellers and customers (exclude other admins)
            return User.objects.exclude(user_type__id=1)

        else:
            return User.objects.none()

class UserRetrieveUpdateDestroyView(generics.RetrieveUpdateDestroyAPIView):
    queryset = User.objects.all()
    serializer_class = CustomUserSerializer
    permission_classes = [IsAdminOrSuperUser]  # ✅ Restrict to admin/superuser only
    lookup_field = 'id'
