from rest_framework.permissions import BasePermission

class IsAdminOrSuperUser(BasePermission):
    """
    Allows access only to admin users or superusers.
    """
    def has_permission(self, request, view):
        return request.user and (request.user.is_staff or request.user.is_superuser)
