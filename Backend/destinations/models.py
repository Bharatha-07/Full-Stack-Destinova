from django.db import models

# Create your models here.


class Destination(models.Model):
    image=models.ImageField(upload_to='destinations/')
    location=models.CharField(max_length=100)
    description=models.CharField(max_length=500)
    
    
    def __str__(self):
        return self.location