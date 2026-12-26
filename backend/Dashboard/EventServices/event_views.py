from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import AllowAny
from rest_framework.parsers import MultiPartParser, FormParser, JSONParser
from rest_framework import status

from Application.EventServices.event_models import Event
from Application.EventServices.event_serializers import EventSerializer


class EventCreateView(APIView):

    authentication_classes = []
    permission_classes = [AllowAny]

    parser_classes = [MultiPartParser, FormParser, JSONParser]

    def post(self, request):

        serializer = EventSerializer(
            data=request.data,
            context={"request": request}
        )

        serializer.is_valid(raise_exception=True)
        serializer.save()

        return Response(
            {
                "message": "Event created successfully.",
                "data": serializer.data
            },
            status=status.HTTP_201_CREATED
        )