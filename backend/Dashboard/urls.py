from django.urls import path,include

urlpatterns = [
    path('events/', include('Dashboard.EventServices.event_urls')),

]

