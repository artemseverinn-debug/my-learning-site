# faq/serializers.py

from rest_framework import serializers
from .models import FAQ

class FAQSerializer(serializers.ModelSerializer):
    class Meta:
        model = FAQ
        # Вказуємо поля, які ми хочемо віддавати
        fields = ('id', 'question', 'answer')