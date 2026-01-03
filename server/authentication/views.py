from django.shortcuts import render
from rest_framework import generics
from rest_framework.decorators import APIView
from rest_framework.response import Response
from rest_framework.permissions import AllowAny,IsAuthenticated
from .serializers import RegisterSerializer
from django.contrib.auth.models import User
# Create your views here.

class Register_view(generics.ListCreateAPIView):
    queryset = User.objects.all()
    serializer_class = RegisterSerializer
    permission_classes = [AllowAny]

class Producted_view(APIView):
    permission_classes = [IsAuthenticated]
    def get(self,request):
        context={
            "data":"welcome"
        }
        return Response(context)