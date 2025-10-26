# applications/admin.py

from django.contrib import admin
from .models import ApplicationForm

@admin.register(ApplicationForm)
class ApplicationFormAdmin(admin.ModelAdmin):
    list_display = ('full_name', 'email', 'phone_number', 'course_name', 'status', 'created_at')
    list_filter = ('status', 'course_name', 'created_at')
    search_fields = ('full_name', 'email', 'phone_number')
    
    # Дозволяє змінювати статус прямо зі списку
    list_editable = ('status',) 
    
    # Робимо дані клієнта "тільки для читання" (адмін не має їх змінювати)
    readonly_fields = ('full_name', 'email', 'phone_number', 'course_name', 'created_at')