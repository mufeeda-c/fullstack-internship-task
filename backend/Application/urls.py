from django.urls import path,include

urlpatterns = [
    path('events/', include('Application.EventServices.event_urls')),
    path('contact/', include('Application.ContactServices.contact_urls'))
]

