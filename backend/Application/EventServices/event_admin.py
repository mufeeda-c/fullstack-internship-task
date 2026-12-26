from django.contrib import admin
from .event_models import Event, EventRegistration


@admin.register(Event)
class EventAdmin(admin.ModelAdmin):

    list_display = (
        "title",
        "category",
        "subtitle",
        "image",
        "time",
        "date",
        "location",
        "filled",
        "total",
        "distance",
        "difficulty",
        "price",
        "description",
        "status",
        "is_published"
    )

    list_filter = ("category", "date")

    search_fields = ("title", "location")


@admin.register(EventRegistration)
class EventRegistrationAdmin(admin.ModelAdmin):

    list_display = (
        "fullName",
        "event",
        "phone",
        "email",
        "riders",
        "created_at",
    )

    list_filter = ("event", "bikeType", "experience")

    search_fields = ("fullName", "email", "phone")