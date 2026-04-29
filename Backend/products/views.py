from django.shortcuts import render
from .models import Product

def index(request):
    # Получаем все товары из базы данных
    products = Product.objects.all()
    # Передаем их в шаблон index.html
    return render(request, 'index.html', {'products': products})

def contact_view(request):
    return render(request, 'contacts.html')
