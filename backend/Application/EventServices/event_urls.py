from django.urls import path
from .event_views import EventListView

urlpatterns = [
    path(
        '',
        EventListView.as_view(),
        name='event-view'
    ),
]