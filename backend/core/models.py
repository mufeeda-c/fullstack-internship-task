from django.db import models

# Create your models here.

class Category(models.Model):
    name = models.CharField(max_length=100, unique=True)

    def __str__(self):
        return self.name


class Brand(models.Model):
    name = models.CharField(max_length=100, unique=True)

    def __str__(self):
        return self.name


class Bike(models.Model):

    SIZE_CHOICES = [
        ('S', 'S'),
        ('M', 'M'),
        ('L', 'L'),
        ('XL', 'XL'),
        ('XXL', 'XXL'),
        ('44', '44'),
        ('49', '49'),
        ('50', '50'),
        ('52', '52'),
        ('54', '54'),
        ('56', '56'),
        ('58', '58'),
    ]

    WHEEL_SIZE_CHOICES = [
        ('16 inch', '16 inch'),
        ('20 inch', '20 inch'),
        ('24 inch', '24 inch'),
        ('700 C (28 inch)', '700 C (28 inch)'),
        ('27.5 inch (650 C)', '27.5 inch (650 C)'),
        ('26 inch (559 C)', '26 inch (559 C)'),
        ('29 inch (622 C)', '29 inch (622 C)'),
    ]

    MATERIAL_CHOICES = [
        ('Alloy', 'Alloy'),
        ('Carbon', 'Carbon'),
        ('Hardtail Steel', 'Hardtail Steel'),
        ('High Strength Steel', 'High Strength Steel'),
        ('Alloy with Carbon Fork', 'Alloy with Carbon Fork'),
        ('Alloy with Suspension Fork', 'Alloy with Suspension Fork'),
        ('High Strength Alloy', 'High Strength Alloy'),
    ]

    SUSPENSION_CHOICES = [
        ('Rear', 'Rear'),
        ('Front & Rear', 'Front & Rear'),
        ('Rigid', 'Rigid'),
        ('Front', 'Front'),
    ]

    TRAVEL_CHOICES = [
        ('75 mm', '75 mm'),
        ('80 mm', '80 mm'),
        ('110 mm', '110 mm'),
        ('120 mm', '120 mm'),
        ('130 mm', '130 mm'),
    ]

    # Basic details
    name = models.CharField(max_length=200)
    category = models.ForeignKey(
        Category,
        on_delete=models.PROTECT,
        related_name='bikes'
    )
    brand = models.ForeignKey(
        Brand,
        on_delete=models.PROTECT,
        related_name='bikes'
    )

    description = models.TextField(blank=True)

    # Price
    price = models.DecimalField(
        max_digits=10,
        decimal_places=2
    )

    # Specifications
    color = models.CharField(max_length=50)
    size = models.CharField(
        max_length=20,
        choices=SIZE_CHOICES
    )
    wheel_size = models.CharField(
        max_length=50,
        choices=WHEEL_SIZE_CHOICES
    )
    material = models.CharField(
        max_length=100,
        choices=MATERIAL_CHOICES
    )
    suspension = models.CharField(
        max_length=50,
        choices=SUSPENSION_CHOICES
    )
    rear_suspension_travel = models.CharField(
        max_length=20,
        choices=TRAVEL_CHOICES,
        blank=True,
        null=True
    )

    # Product image
    image = models.ImageField(
        upload_to='bikes/',
        blank=True,
        null=True
    )

    stock = models.PositiveIntegerField(default=0)
    is_available = models.BooleanField(default=True)

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return self.name
