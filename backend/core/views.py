from rest_framework import viewsets, permissions
from .models import TypingSession, Lesson
from .serializers import TypingSessionSerializer, LessonSerializer

class LessonViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Lesson.objects.all()
    serializer_class = LessonSerializer
    permission_classes = [permissions.AllowAny] # Allow guests to see lessons? Or IsAuthenticated? Let's allow any for now.

class TypingSessionViewSet(viewsets.ModelViewSet):
    serializer_class = TypingSessionSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return TypingSession.objects.filter(user=self.request.user).order_by('-created_at')

    def perform_create(self, serializer):
        serializer.save(user=self.request.user)
