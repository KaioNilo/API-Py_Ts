from django.db import models

class Product(models.Model):
    name = models.CharField(max_length=100)
    description = models.TextField(default='', blank=True)
    price = models.DecimalField(max_digits=10, decimal_places=2, default=0.00)
    image = models.URLField(max_length=500, blank=True, default='')

    def __str__(self):
        return self.name