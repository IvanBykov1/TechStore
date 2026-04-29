from flask import Flask, render_template, jsonify

app = Flask(__name__)

# 1. Твоя база данных товаров (имитация БД)
# В будущем эти данные будут грузиться из SQLite или PostgreSQL
products_db = [
    {"id": 1, "name": "Смартфон X", "specs": "6.1', 128GB, iOS", "price": 45000, "img": "https://placeholder.com"},
    {"id": 2, "name": "Наушники Pro", "specs": "ANC, Bluetooth 5.3", "price": 12000, "img": "https://placeholder.com"},
    {"id": 3, "name": "Смарт-часы 5", "specs": "OLED, GPS, Water Resistant", "price": 22000, "img": "https://placeholder.com"},
    {"id": 4, "name": "Ультрабук Air", "specs": "13.6', M2, 8GB, 256GB", "price": 95000, "img": "https://placeholder.com"},
    {"id": 5, "name": "Монитор 4K", "specs": "27', IPS, 144Hz", "price": 30000, "img": "https://placeholder.com"},
    {"id": 6, "name": "Товар года", "specs": "Национальная премия популярности", "price": 1000, "img": "https://tildacdn.com"}
]

# --- МАРШРУТЫ ДЛЯ СТРАНИЦ ---

@app.route('/')
def index():
    """Главная страница"""
    # Передаем только первые 3 товара как "Популярные"
    return render_template('index.html', products=products_db[:3])

@app.route('/catalog')
def catalog():
    """Страница каталога со всеми товарами"""
    return render_template('catalog.html', products=products_db)

@app.route('/basket')
def basket():
    """Страница корзины"""
    return render_template('basket.html')

@app.route('/contacts')
def contacts():
    """Страница контактов"""
    return render_template('contacts.html')

@app.route('/register')
def register():
    """Страница регистрации"""
    return render_template('register.html')

# --- API ДЛЯ JAVASCRIPT ---

@app.route('/api/products')
def get_products():
    """Эндпоинт, чтобы JS мог получить список товаров в JSON"""
    return jsonify(products_db)

# --- ЗАПУСК СЕРВЕРА ---

if __name__ == '__main__':
    # Запускаем в режиме отладки (debug), 
    # чтобы сервер сам перезагружался при изменениях в коде
    app.run(debug=True)
