import sqlite3

def fill_data():
    conn = sqlite3.connect('my_shop.db')
    cursor = conn.cursor()

    # Список товаров для добавления
    products_to_add = [
        ('Смартфон X', "6.1', 128GB, iOS", 45000, 'phone'),
        ('Наушники Pro', "ANC, Bluetooth 5.3", 12000, 'audio'),
        ('Ультрабук Air', "13.6', M2, 8GB, 256GB", 95000, 'laptop'),
        ('Монитор 4K', "27', IPS, 144Hz", 30000, 'monitor'),
        ('Товар года', "Национальная премия", 1000, 'other')
    ]

    # Добавляем данные
    cursor.executemany('''
    INSERT INTO products (name, specs, price, category) 
    VALUES (?, ?, ?, ?)
    ''', products_to_add)

    conn.commit()
    print(f"Добавлено товаров: {len(products_to_add)}")
    conn.close()

if __name__ == '__main__':
    fill_data()
