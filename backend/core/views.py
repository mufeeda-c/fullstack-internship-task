from django.shortcuts import render
from rest_framework import viewsets
from rest_framework.parsers import MultiPartParser, FormParser, JSONParser

from .models import Category, Brand, Bike
from .serializers import CategorySerializer,BrandSerializer,BikeSerializer

# Create your views here.
class CategoryViewSet(viewsets.ModelViewSet):
    queryset = Category.objects.all()
    serializer_class = CategorySerializer


class BrandViewSet(viewsets.ModelViewSet):
    queryset = Brand.objects.all()
    serializer_class = BrandSerializer


class BikeViewSet(viewsets.ModelViewSet):
    queryset = Bike.objects.select_related(
        'category', 'brand'
    ).all()

    serializer_class = BikeSerializer

    parser_classes = [
        MultiPartParser,
        FormParser,
        JSONParser
    ]