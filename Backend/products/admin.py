from django.contrib import admin
from .models import Product, Category

@admin.register(Product)
class ProductAdmin(admin.ModelAdmin):
    # Какие колонки показывать в списке
    list_display = ('name', 'price', 'category')
    # По каким полям можно искать
    search_fields = ('name', 'specs')
    # Фильтры справа
    list_filter = ('category',)

admin.site.register(Category)
