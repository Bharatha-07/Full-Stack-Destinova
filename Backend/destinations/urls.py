from django.urls import path
from . import views


urlpatterns=[
    path('destinations/', views.destination_list_create ),
    path('destinations/<int:id>', views.destionation_detail)
]