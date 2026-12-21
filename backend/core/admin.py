
from django.contrib import admin
from .models import Category, Brand, Bike

admin.site.register(Category)
admin.site.register(Brand)


@admin.register(Bike)
class BikeAdmin(admin.ModelAdmin):
    list_display = (
        'name',
        'brand',
        'category',
        'price',
        'size',
        'color',
        'stock',
        'is_available',
    )

    list_filter = (
        'category',
        'brand',
        'size',
        'wheel_size',
        'material',
        'suspension',
        'is_available',
    )

    search_fields = ('name', 'brand__name')
