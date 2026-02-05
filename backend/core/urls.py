from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import TypingSessionViewSet, LessonViewSet

router = DefaultRouter()
router.register(r'sessions', TypingSessionViewSet, basename='session')
router.register(r'lessons', LessonViewSet, basename='lesson')

urlpatterns = [
    path('', include(router.urls)),
]
