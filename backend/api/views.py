from django.shortcuts import render
from rest_framework.decorators import api_view
from rest_framework.response import Response

@api_view(['GET']) # Le dice a DRF que esto solo acepta peticiones GET
def test_endpoint(request):
    """
    Un endpoint de prueba para ver si React se puede conectar.
    """
    data = {
        "message": "¡Hola desde Django! 👋",
        "status": "conectado"
    }
    return Response(data) # Devuelve los datos como JSON