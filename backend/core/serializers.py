from rest_framework import serializers
from .models import TypingSession, Lesson, User

class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ['id', 'username', 'email']

class LessonSerializer(serializers.ModelSerializer):
    class Meta:
        model = Lesson
        fields = '__all__'

class TypingSessionSerializer(serializers.ModelSerializer):
    class Meta:
        model = TypingSession
        fields = ['id', 'wpm', 'accuracy', 'duration_seconds', 'lesson', 'created_at']
        read_only_fields = ['created_at']

    def create(self, validated_data):
        validated_data['user'] = self.context['request'].user
        return super().create(validated_data)
