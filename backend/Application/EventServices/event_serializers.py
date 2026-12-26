from rest_framework import serializers
from .event_models import Event,EventRegistration

class EventSerializer(serializers.ModelSerializer):

    filled = serializers.IntegerField(read_only=True)
    image = serializers.SerializerMethodField()

    class Meta:
        model = Event
        fields = "__all__"

    def get_image(self, obj):
        request = self.context.get("request")

        if obj.image and request:
            return request.build_absolute_uri(obj.image.url)

        if obj.image:
            return obj.image.url

        return None


class EventRegistrationSerializer(serializers.ModelSerializer):

    class Meta:
        model = EventRegistration
        fields = [
            "id",
            "event",
            "fullName",
            "phone",
            "email",
            "riders",
            "bikeType",
            "experience",
            "emergencyContact",
            "specialNotes",
            "safetyAgreed",
            "created_at",
        ]
        read_only_fields = ["id", "created_at"]

    def validate(self, data):

        if not data.get("safetyAgreed"):
            raise serializers.ValidationError({
                "safetyAgreed": "Safety agreement is required."
            })

        riders = data.get("riders", 1)
        event = data.get("event")

        if not event:
            raise serializers.ValidationError({
                "event": "Please select an event."
            })
        if riders < 1:
            raise serializers.ValidationError({
                "riders": "At least one rider is required."
            })
        available_spots = event.total - event.filled

        if riders > available_spots:
            raise serializers.ValidationError({
                "riders": "Not enough available spots for this event."
            })

        return data
