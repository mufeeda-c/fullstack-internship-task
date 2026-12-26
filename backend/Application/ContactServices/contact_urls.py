from django.urls import path,include
from .contact_views import ContactEnquiryView

urlpatterns = [
    path('', ContactEnquiryView.as_view(), name='contact-enquiry'),
]