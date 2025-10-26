# faq/urls.py

from django.urls import path
from .views import FAQListView

urlpatterns = [
    # Маршрут для списку: /api/faq/
    path('faq/', FAQListView.as_view(), name='faq-list'),
]