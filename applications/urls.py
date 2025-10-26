# applications/urls.py

from django.urls import path
from .views import ApplicationFormCreateView

urlpatterns = [
    # Маршрут для создания заявок: /api/applications/create/
    path('applications/create/', ApplicationFormCreateView.as_view(), name='application-create'),
]