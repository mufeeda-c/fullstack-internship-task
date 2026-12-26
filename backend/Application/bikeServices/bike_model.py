from django.db import models

class BikeWheelSizeModel(models.Model):
    wheel_size = models.CharField(max_length=255,unique=True)
    
    created = models.DateTimeField(auto_now_add=True)
    updated = models.DateTimeField(auto_now=True)
    
    def __str__(self):
        return self.wheel_size

class BikeCategoryModel(models.Model):
    category_name = models.CharField(max_length=255,unique=True)
    category_image = models.ImageField(upload_to="bike_categories/")
    
    created = models.DateTimeField(auto_now_add=True)
    updated = models.DateTimeField(auto_now=True)
    
    def __str__(self):
        return self.category_name
    
class BikeBrandsModel(models.Model):
    brand_name = models.CharField(max_length=255,unique=True)
    brand_image = models.ImageField(upload_to="bike_brands/")
    brand_description = models.TextField(blank=True,null=True)
    
    created = models.DateTimeField(auto_now_add=True)
    updated = models.DateTimeField(auto_now=True)
    
    def __str__(self):
        return self.brand_name
    
class BikeMaterialModel(models.Model):
    material = models.CharField(max_length=255,unique=True)
    
    created = models.DateTimeField(auto_now_add=True)
    updated = models.DateTimeField(auto_now=True)
    
    def __str__(self):
        return self.material
    
class BikeSuspensionModel(models.Model):
    suspension = models.CharField(max_length=255,unique=True)
    
    created = models.DateTimeField(auto_now_add=True)
    updated = models.DateTimeField(auto_now=True)
    
    def __str__(self):
        return self.suspension    
    

    
class BikeRearSuspensionModel(models.Model):
    rear_suspension = models.CharField(max_length=255,unique=True)
    
    created = models.DateTimeField(auto_now_add=True)
    updated = models.DateTimeField(auto_now=True)
    
    def __str__(self):
        return self.rear_suspension
    
    
class BikeColorModel(models.Model):
    color_name = models.CharField(max_length=255,unique=True)
    color_code = models.CharField(max_length=7,unique=True)
    color_image = models.ImageField(upload_to="bike_colors/")
    
    created = models.DateTimeField(auto_now_add=True)
    updated = models.DateTimeField(auto_now=True)
    
    def __str__(self):
        return self.color_name    
    
class BikeSizeModel(models.Model):
    size = models.CharField(max_length=255,unique=True)
    
    created = models.DateTimeField(auto_now_add=True)
    updated = models.DateTimeField(auto_now=True)
    
    def __str__(self):
        return self.size
          



    


    

    

