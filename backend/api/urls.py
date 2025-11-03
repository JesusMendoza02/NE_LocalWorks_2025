# backend/api/urls.py
from django.urls import path
from . import views

urlpatterns = [
    # Cuando alguien visite /api/test/, llama a la función test_endpoint
    path('test/', views.test_endpoint, name='test_endpoint'),
]