from rest_framework import serializers
from .bike_models import BikeCategoryModel, BikeBrandsModel,BikeColorModel,BikeSizeModel,BikeWheelSizeModel,BikeMaterialModel,BikeSuspensionModel,BikeRearSuspensionModel

class BikeCategorySerializer(serializers.ModelSerializer):
    class Meta:
        model = BikeCategoryModel
        fields = "__all__"
        read_only_fields = ["id", "created", "updated"]
        
class BikeBrandsSerializer(serializers.ModelSerializer):
    class Meta:
        model = BikeBrandsModel
        fields = "__all__"
        read_only_fields = ["id", "created", "updated"]
        
class BikeColorSerializer(serializers.ModelSerializer):
    class Meta:
        model = BikeColorModel
        fields = "__all__"
        read_only_fields = ["id", "created", "updated"]
        
class BikeSizeSerializer(serializers.ModelSerializer):
    class Meta:
        model = BikeSizeModel
        fields = "__all__"
        read_only_fields = ["id", "created", "updated"]
        
class BikeWheelSizeSerializer(serializers.ModelSerializer):
    class Meta:
        model = BikeWheelSizeModel
        fields = "__all__"
        read_only_fields = ["id", "created", "updated"]
        
class BikeMaterialSerializer(serializers.ModelSerializer):
    class Meta:
        model = BikeMaterialModel
        fields = "__all__"
        read_only_fields = ["id", "created", "updated"]
        
class BikeSuspensionSerializer(serializers.ModelSerializer):
    class Meta:
        model = BikeSuspensionModel
        fields = "__all__"
        read_only_fields = ["id", "created", "updated"]
        
class BikeRearSuspensionSerializer(serializers.ModelSerializer):
    class Meta:
        model = BikeRearSuspensionModel
        fields = "__all__"
        read_only_fields = ["id", "created", "updated"]
        