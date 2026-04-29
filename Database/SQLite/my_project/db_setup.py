import sqlite3

def setup_database():
    # Подключаемся (создаст файл my_shop.db)
    conn = sqlite3.connect('my_shop.db')
    cursor = conn.cursor()

    # Создаем таблицу товаров
    cursor.execute('''
    CREATE TABLE IF NOT EXISTS products (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        specs TEXT,
        price INTEGER NOT NULL,
        category TEXT
    )
    ''')

    print("База данных успешно создана и готова к работе!")
    conn.commit()
    conn.close()

if __name__ == '__main__':
    setup_database()
