# faq/views.py

from rest_framework import generics
from .models import FAQ
from .serializers import FAQSerializer

class FAQListView(generics.ListAPIView):
    """
    Повертає список всіх *активних* питань та відповідей (FAQ).
    """
    # Фільтруємо queryset, щоб повертати тільки активні
    queryset = FAQ.objects.filter(is_active=True)
    serializer_class = FAQSerializer
    
    # Вимикаємо пагінацию (розбиття на сторінки), 
    # щоб отримати всі питання одним списком
    pagination_class = None