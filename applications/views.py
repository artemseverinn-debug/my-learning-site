# applications/views.py

from rest_framework import generics, status
from rest_framework.response import Response
from .models import ApplicationForm
from .serializers import ApplicationFormSerializer

class ApplicationFormCreateView(generics.CreateAPIView):
    """
    Принимает POST-запросы для создания новых заявок.
    """
    queryset = ApplicationForm.objects.all()
    serializer_class = ApplicationFormSerializer

    def create(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        
        # Проверяем, прошли ли данные валидацию
        if serializer.is_valid():
            # Сохраняем объект в базу
            self.perform_create(serializer)
            headers = self.get_success_headers(serializer.data)
            
            # Отправляем успешный ответ (HTTP 201 Created)
            return Response(
                {"detail": "Спасибо! Ваша заявка принята."}, 
                status=status.HTTP_201_CREATED, 
                headers=headers
            )
        
        # Если данные не прошли валидацию, отправляем ошибку (HTTP 400 Bad Request)
        return Response(
            serializer.errors, 
            status=status.HTTP_400_BAD_REQUEST
        )