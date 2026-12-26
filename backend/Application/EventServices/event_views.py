from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import AllowAny
from rest_framework import status
from django.db.models import Q,Count
from django.db import transaction


from .event_models import Event
from .event_serializers import EventSerializer,EventRegistrationSerializer


class EventListView(APIView):

    authentication_classes = []
    permission_classes = [AllowAny]

    def get(self, request):

        events = Event.objects.filter(
            status__in=["upcoming", "ongoing"],
            is_published=True
        )
        # Calculate total count for each category
        category_counts = (
            events.values("category")
            .annotate(count=Count("id"))
        )

        # Convert category counts into a dictionary
        counts = {
            item["category"]: item["count"]
            for item in category_counts
        }
        
        category = request.GET.get('category', '').strip()
        search = request.GET.get('search', '').strip()

        if category and category != "all":
            events = events.filter(category=category)
            
        
        if search:
            events = events.filter(
                Q(title__icontains=search) |
                Q(location__icontains=search)
            )    
        
        serializer = EventSerializer(
            events,
            many=True,
            context={"request": request}
        )
        
        return Response(
            {
                "events":serializer.data,
                "categories":[
                    {
                        "key": "Community",
                        "label": "Community Rides",
                        "count": counts.get("Community", 0)
                    },
                    {
                        "key": "Trail",
                        "label": "Mountain & Trail",
                        "count": counts.get("Trail", 0)
                    },
                    {
                        "key": "Races",
                        "label": "Races",
                        "count": counts.get("Races", 0)
                    },
                    {
                        "key": "Workshop",
                        "label": "Workshop",
                        "count": counts.get("Workshop", 0)
                    }
                ],
                "total_count": sum(counts.values())
            },
            status=status.HTTP_200_OK
        )
        
        
class EventRegistrationView(APIView):

    authentication_classes = []
    permission_classes = [AllowAny]

    @transaction.atomic
    def post(self, request):

        serializer = EventRegistrationSerializer(data=request.data)

        if serializer.is_valid():
            registration = serializer.save()
            print(serializer.data)
            return Response({
                "message": "Registration successful",
                "registration": serializer.data,
            }, status=status.HTTP_201_CREATED)
        print(serializer.errors)    
        return Response(
            serializer.errors,
            status=status.HTTP_400_BAD_REQUEST
        )