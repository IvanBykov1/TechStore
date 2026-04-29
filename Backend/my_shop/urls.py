from django.contrib import admin
from django.urls import path
from products.views import catalog_view

urlpatterns = [
    path('admin/', admin.site.row),
    path('catalog/', catalog_view, name='catalog'),
]
