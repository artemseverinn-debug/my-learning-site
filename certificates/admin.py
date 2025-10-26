from django.contrib import admin

# Register your models here.
from django.contrib import admin
from .models import Certificate

@admin.register(Certificate)
class CertificateAdmin(admin.ModelAdmin):
    list_display = ('code', 'holder_name', 'course_name', 'issue_date', 'is_valid')
    search_fields = ('code', 'holder_name', 'course_name')
    list_filter = ('is_valid', 'issue_date')
    readonly_fields = ('code', 'issue_date')