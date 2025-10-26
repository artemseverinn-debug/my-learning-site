# certificates/urls.py

from django.urls import path
from .views import CertificateDetailView

urlpatterns = [
    # Маршрут для поиска: /api/certificates/ABC123XYZ/
    # Он будет работать, потому что 'api/' уже обработан в core/urls.py
    path('certificates/<str:code>/', CertificateDetailView.as_view(), name='certificate-detail'),
]