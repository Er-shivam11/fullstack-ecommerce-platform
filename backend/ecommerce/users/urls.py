from django.urls import path
from rest_framework_simplejwt.views import TokenRefreshView
from .views import SignupView, LoginView,LogoutView,UserProfileView,ShopSetupView,UserListCreateView, UserRetrieveUpdateDestroyView

from rest_framework_simplejwt.views import TokenBlacklistView
from rest_framework_simplejwt.views import (
    TokenObtainPairView,
    TokenRefreshView,
)
urlpatterns = [
    path('signup/', SignupView.as_view(), name='signup'),  # Signup API
    path('login/', LoginView.as_view(), name='login'),  # JWT Login API
    path('token/refresh/', TokenRefreshView.as_view(), name='token_refresh'),  # Refresh Token
    path('token/', TokenObtainPairView.as_view(), name='token_obtain_pair'),
    path('logout/', LogoutView.as_view(), name='logout'),
    path("profile/", UserProfileView.as_view(), name="user-profile"),
    path('seller/shopsetup/', ShopSetupView.as_view(), name='shop-setup'),
    path('admin/users/', UserListCreateView.as_view(), name='admin-user-list-create'),
    path('admin/users/<int:id>/', UserRetrieveUpdateDestroyView.as_view(), name='admin-user-detail'),
    
]
