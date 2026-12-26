from django.urls import path,include
from .contact_view import ContactEnquiryListView

urlpatterns = [
    path('', ContactEnquiryListView.as_view(), name='contact-enquiry'), 
]    