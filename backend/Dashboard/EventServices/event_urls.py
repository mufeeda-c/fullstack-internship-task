from django.urls import path
from .event_views import EventCreateView

urlpatterns = [
    path(
        'create/',
        EventCreateView.as_view(),
        name='event-create'
    ),
]