# applications/models.py

from django.db import models

class ApplicationForm(models.Model):
    # Статуси обробки заявки
    STATUS_CHOICES = [
        ('NEW', 'Нова'),
        ('PROCESSING', 'В обробці'),
        ('COMPLETED', 'Завершено'),
    ]

    # Дані від клієнта
    full_name = models.CharField(max_length=100, verbose_name="Повне ім'я")
    email = models.EmailField(verbose_name="Email")
    phone_number = models.CharField(max_length=20, verbose_name="Номер телефону")
    
    # Можна зробити полем ForeignKey, але для початку вистачить CharField
    course_name = models.CharField(max_length=150, verbose_name="Назва курсу", blank=True)
    
    # Службові поля
    created_at = models.DateTimeField(auto_now_add=True, verbose_name="Дата створення")
    status = models.CharField(
        max_length=20,
        choices=STATUS_CHOICES,
        default='NEW',
        verbose_name="Статус"
    )

    class Meta:
        verbose_name = "Заявка на навчання"
        verbose_name_plural = "Заявки на навчання"
        ordering = ['-created_at'] # Сортувати від нових до старих

    def __str__(self):
        return f"Заявка від {self.full_name} ({self.status})"