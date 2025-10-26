# core/urls.py

from django.contrib import admin
from django.urls import path, include

urlpatterns = [
    path('admin/', admin.site.urls),
    
    # Существующие маршруты сертификатов
    path('api/', include('certificates.urls')),
    
    # НОВЫЕ маршруты для заявок
    path('api/', include('applications.urls')), # <-- ДОБАВЬТЕ ЭТО
    path('api/', include('faq.urls')),         # <-- И ЭТО
]