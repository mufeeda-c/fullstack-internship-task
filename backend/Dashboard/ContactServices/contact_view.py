from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from Application.ContactServices.contact_serializers import ContactEnquirySerializer
from Application.ContactServices.contact_models import ContactEnquiryModel
from rest_framework.permissions import IsAdminUser
from .pagination import DashboardPagination

class ContactEnquiryListView(APIView):
    permission_classes = [IsAdminUser]

    def get(self, request):
        search_query = request.GET.get('search', '').strip()
        try:
            enquiries = ContactEnquiryModel.objects.all().order_by('-created')
            if search_query:
                enquiries = enquiries.filter(
                    fullName__icontains=search_query
                )
            paginator = DashboardPagination()
            paginated_enquiries = paginator.paginate_queryset(enquiries, request)
            serializer = ContactEnquirySerializer(paginated_enquiries, many=True)
            return paginator.get_paginated_response(serializer.data)
        except Exception as e:
            return Response(
                {"error": str(e)},
                status=status.HTTP_500_INTERNAL_SERVER_ERROR
            )