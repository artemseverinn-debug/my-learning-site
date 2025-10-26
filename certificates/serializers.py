# certificates/serializers.py

from rest_framework import serializers
from .models import Certificate

class CertificateSerializer(serializers.ModelSerializer):
    class Meta:
        model = Certificate
        # Указываем, какие поля модели будут включены в JSON-ответ
        fields = ('code', 'holder_name', 'course_name', 'issue_date', 'is_valid')