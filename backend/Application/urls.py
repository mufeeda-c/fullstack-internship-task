from django.urls import path,include

urlpatterns = [
    path('events/', include('Application.EventServices.event_urls'))

]

