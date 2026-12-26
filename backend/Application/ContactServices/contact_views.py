from rest_framework.views import APIView    
from rest_framework.response import Response
from rest_framework.permissions import AllowAny
from rest_framework import status
from .contact_serializers import ContactEnquirySerializer
from .contact_models import ContactEnquiryModel

class ContactEnquiryView(APIView):
    authentication_classes = []
    permission_classes = [AllowAny]

    def post(self, request):
        serializer = ContactEnquirySerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(
                {"message": "Enquiry submitted successfully."},
                status=status.HTTP_201_CREATED
            )
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)