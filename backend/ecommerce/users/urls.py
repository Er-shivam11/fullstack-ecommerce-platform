from django.urls import path
from rest_framework_simplejwt.views import TokenRefreshView

from .views import (
    SignupView,
    LoginView,
    LogoutView,
    UserProfileView,
    ShopSetupView,
)

urlpatterns = [

    path("signup/", SignupView.as_view()),

    path("login/", LoginView.as_view()),

    path("logout/", LogoutView.as_view()),

    path("profile/", UserProfileView.as_view()),

    path("seller/shopsetup/", ShopSetupView.as_view()),

    path("token/refresh/", TokenRefreshView.as_view()),
]