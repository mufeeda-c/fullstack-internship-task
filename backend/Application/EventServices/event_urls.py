from django.urls import path
from .event_views import EventListView,EventRegistrationView

urlpatterns = [
    path(
        '',
        EventListView.as_view(),
        name='event-view'
    ),
    path('register/',EventRegistrationView.as_view(),name='event-register')
]