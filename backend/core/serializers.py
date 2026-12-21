from rest_framework import serializers
from .models import Category, Brand, Bike


class CategorySerializer(serializers.ModelSerializer):
    class Meta:
        model = Category
        fields = '__all__'


class BrandSerializer(serializers.ModelSerializer):
    class Meta:
        model = Brand
        fields = '__all__'


class BikeSerializer(serializers.ModelSerializer):

    category_name = serializers.CharField(
        source='category.name',
        read_only=True
    )

    brand_name = serializers.CharField(
        source='brand.name',
        read_only=True
    )

    class Meta:
        model = Bike
        fields = '__all__'