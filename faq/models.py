# faq/models.py

from django.db import models

class FAQ(models.Model):
    question = models.TextField(verbose_name="Вопрос")
    answer = models.TextField(verbose_name="Ответ")
    
    # Позволяет скрыть/показать вопрос на сайте
    is_active = models.BooleanField(
        default=True,
        verbose_name="Активен (виден на сайте)"
    )
    
    # Для сортировки (чтобы новые были сверху)
    created_at = models.DateTimeField(
        auto_now_add=True,
        verbose_name="Дата создания"
    )

    class Meta:
        verbose_name = "Вопрос-Ответ (FAQ)"
        verbose_name_plural = "Вопросы-Ответы (FAQ)"
        ordering = ['-created_at']

    def __str__(self):
        return self.question[:50] + "..." # Показываем первые 50 символов вопроса