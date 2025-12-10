from django.contrib import admin
from django.urls import path

from . import views

urlpatterns = [
    path('', views.get_products, name='get_all_products'),
    path('product/<int:product_id>', views.get_product, name='get_product'),
    path('data/', views.product_list, name='product_list'),
]
