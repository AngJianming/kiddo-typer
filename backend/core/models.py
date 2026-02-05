from django.db import models
from django.contrib.auth.models import AbstractUser

class User(AbstractUser):
    pass
    # Add extra fields later if needed (e.g. avatar, grade)

class Lesson(models.Model):
    DIFFICULTY_CHOICES = [
        ('easy', 'Easy'),
        ('medium', 'Medium'),
        ('hard', 'Hard'),
    ]
    title = models.CharField(max_length=200)
    content = models.TextField()
    difficulty = models.CharField(max_length=10, choices=DIFFICULTY_CHOICES, default='medium')
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.title

class TypingSession(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='typing_sessions')
    wpm = models.FloatField()
    accuracy = models.FloatField()
    duration_seconds = models.FloatField()
    lesson = models.ForeignKey(Lesson, on_delete=models.SET_NULL, null=True, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.user.username} - {self.wpm} WPM"
