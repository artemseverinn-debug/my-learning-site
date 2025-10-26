# applications/serializers.py

from rest_framework import serializers
from .models import ApplicationForm

class ApplicationFormSerializer(serializers.ModelSerializer):
    class Meta:
        model = ApplicationForm
        # Указываем поля, которые мы ожидаем получить от клиента
        # 'status' и 'created_at' здесь не нужны,
        # так как они устанавливаются автоматически.
        fields = ('full_name', 'email', 'phone_number', 'course_name')