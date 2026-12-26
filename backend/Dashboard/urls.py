from django.urls import path,include

urlpatterns = [
    path('events/', include('Dashboard.EventServices.event_urls')),
    path('contact/', include('Dashboard.ContactServices.contact_urls'))
]

