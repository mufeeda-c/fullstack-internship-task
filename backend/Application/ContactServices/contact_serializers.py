from rest_framework import serializers
from .contact_models import ContactEnquiryModel

class ContactEnquirySerializer(serializers.ModelSerializer):
    class Meta:
        model = ContactEnquiryModel
        fields = "__all__"
        
        read_only_fields = ["id", "created", "updated"]