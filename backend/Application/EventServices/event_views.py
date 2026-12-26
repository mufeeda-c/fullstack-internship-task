from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import AllowAny
from rest_framework import status

from .event_models import Event
from .event_serializers import EventSerializer


class EventListView(APIView):

    authentication_classes = []
    permission_classes = [AllowAny]

    def get(self, request):

        events = Event.objects.filter(
            status__in=["upcoming", "ongoing"],
            is_published=True
        )
        # Category filtering
        category = request.query_params.get("category")
        
        serializer = EventSerializer(
            events,
            many=True,
            context={"request": request}
        )
        categories = [
            {
                "key": value,
                "label": label
            }
            for value, label in Event.CATEGORY_CHOICES
        ]
        return Response(
            {
                "events":serializer.data,
                "categories":categories
            },
            status=status.HTTP_200_OK
        )