# certificates/views.py

from rest_framework import generics
from rest_framework.response import Response
from rest_framework import status
from .models import Certificate
from .serializers import CertificateSerializer

# 1. Представление для поиска сертификата по коду
class CertificateDetailView(generics.RetrieveAPIView):
    serializer_class = CertificateSerializer
    queryset = Certificate.objects.all()
    lookup_field = 'code'  # Использовать поле 'code' для поиска

    def get(self, request, *args, **kwargs):
        code = self.kwargs.get(self.lookup_field).upper()
        try:
            # Ищем сертификат
            certificate = self.get_queryset().get(code__iexact=code)
            # Сериализуем его
            serializer = self.get_serializer(certificate)
            # Возвращаем найденные данные
            return Response(serializer.data, status=status.HTTP_200_OK)
        except Certificate.DoesNotExist:
            # Если сертификат не найден
            return Response(
                {"detail": "Сертификат с таким кодом не найден."},
                status=status.HTTP_404_NOT_FOUND
            )

# 2. (Опционально) Представление для получения публичного списка
# class CertificateListView(generics.ListAPIView):
#     queryset = Certificate.objects.all()
#     serializer_class = CertificateSerializer