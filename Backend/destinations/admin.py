from django.contrib import admin
from .models import Destination
# Register your models here.


class DestionationAdmin(admin.ModelAdmin):
    list_display=['image','location','description']


admin.site.register(Destination,DestionationAdmin)