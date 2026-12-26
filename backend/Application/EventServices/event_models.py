from django.db import models
from django.db.models import Sum

class Event(models.Model):

    CATEGORY_CHOICES = [
        ("Community", "Community Rides"),
        ("Trail", "Mountain & Trail"),
        ("Races", "Races & Speed"),
        ("Workshop", "Workshop"),
    ]
    DIFFICULTY_CHOICES = [
        ('All Levels', 'All Levels'),
        ('Beginner Friendly', 'Beginner Friendly'),
        ('Intermediate', 'Intermediate'),
        ('Advanced', 'Advanced'),
        ('Expert', 'Expert'),
    ]
    STATUS_CHOICES = [
        ('upcoming', 'Upcoming'),
        ('ongoing', 'Ongoing'),
        ('completed', 'Completed'),
        ('cancelled', 'Cancelled'),
    ]
    category = models.CharField(
        max_length=20,
        choices=CATEGORY_CHOICES
    )

    title = models.CharField(max_length=200)
    subtitle = models.CharField(max_length=200)

    image = models.ImageField(upload_to="events/")

    date = models.DateField()
    time = models.CharField(max_length=100)

    location = models.CharField(max_length=200)

    distance = models.PositiveIntegerField()
    difficulty = models.CharField(max_length=100,choices=DIFFICULTY_CHOICES, default='Intermediate')

    price = models.CharField(max_length=100)

    description = models.TextField()

    total = models.PositiveIntegerField(default=50)

    status = models.CharField(max_length=50, choices=STATUS_CHOICES, default='upcoming')
    is_published = models.BooleanField(default=True, db_index=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    class Meta:
        ordering = ['-created_at']
        verbose_name = 'Event'
        verbose_name_plural = 'Events'

    @property
    def filled(self):
        return self.registrations.filter(
            status__in=["confirmed", "attended"]
        ).aggregate(
            total=Sum("riders")
        )["total"] or 0
        
    def __str__(self):
        return self.title


class EventRegistration(models.Model):
    STATUS_CHOICES = [
        ('confirmed', 'Confirmed'),
        ('waitlist', 'Waitlist'),
        ('attended', 'Attended'),
        ('cancelled', 'Cancelled'),
    ]
    
    PAYMENT_STATUS_CHOICES = [
        ('not_required', 'Not Required (Free)'),
        ('paid', 'Paid'),
        ('pending', 'Pending'),
        ('waived', 'Waived'),
    ]
    
    BIKE_CHOICES = [
        ("Road Bike (Drop bar)", "Road Bike (Drop bar)"),
        ("Mountain Bike", "Mountain Bike"),
        ("Hybrid Bike", "Hybrid Bike"),
        ("Gravel Bike", "Gravel Bike"),
        ("Other", "Other"),
    ]

    EXPERIENCE_CHOICES = [
        ("Beginner (0 - 10 km rides)", "Beginner"),
        ("Intermediate (30 - 60 km regular rides)", "Intermediate"),
        ("Advanced (60+ km regular rides)", "Advanced"),
    ]

    event = models.ForeignKey(
        Event,
        on_delete=models.CASCADE,
        related_name="registrations"
    )

    fullName = models.CharField(max_length=150)
    phone = models.CharField(max_length=15)
    email = models.EmailField()

    riders = models.PositiveSmallIntegerField(default=1)

    bikeType = models.CharField(
        max_length=100,
        choices=BIKE_CHOICES
    )

    experience = models.CharField(
        max_length=100,
        choices=EXPERIENCE_CHOICES
    )

    emergencyContact = models.CharField(
        max_length=150,
        blank=True
    )

    specialNotes = models.TextField(blank=True)

    safetyAgreed = models.BooleanField(default=False)

    created_at = models.DateTimeField(auto_now_add=True)
    status = models.CharField(max_length=50, choices=STATUS_CHOICES, default='confirmed')
    payment_status = models.CharField(max_length=50, choices=PAYMENT_STATUS_CHOICES, default='not_required')
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['-created_at']
        verbose_name = 'Event Registration'
        verbose_name_plural = 'Event Registrations'
        constraints = [
            models.UniqueConstraint(
                fields=['event', 'phone'],
                name='unique_event_phone_registration'
            )
        ]

    def __str__(self):
        return f"{self.fullName} - {self.event.title}"