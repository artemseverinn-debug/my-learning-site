from django.db import models

# Create your models here.
# certificates/models.py

from django.db import models
from django.utils.crypto import get_random_string

# Функція для генерації унікального коду сертифіката
def generate_unique_code():
    return get_random_string(length=12).upper()

class Certificate(models.Model):
    # Унікальний код для публічної перевірки
    code = models.CharField(
        max_length=12,
        unique=True,
        default=generate_unique_code,
        editable=False,  # Адміністратор не може його змінювати
        verbose_name="Код сертифіката"
    )
    
    # Інформація про власника
    holder_name = models.CharField(
        max_length=100,
        verbose_name="Ім'я власника"
    )
    
    # Інформація про курс
    course_name = models.CharField(
        max_length=150,
        verbose_name="Назва курсу"
    )
    
    # Дати
    issue_date = models.DateField(
        auto_now_add=True,
        verbose_name="Дата видачі"
    )
    
    # Додаткова інформація
    is_valid = models.BooleanField(
        default=True,
        verbose_name="Дійсний"
    )

    class Meta:
        verbose_name = "Сертифікат"
        verbose_name_plural = "Сертифікати"

    def __str__(self):
        return f"{self.code} - {self.holder_name}"