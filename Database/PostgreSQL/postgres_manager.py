import psycopg2

# Параметры подключения (укажи свои, которые задал при установке Postgres)
config = {
    "dbname": "tech_store",
    "user": "postgres",       # стандартный пользователь
    "password": "your_password", 
    "host": "127.0.0.1",
    "port": "5432"            # стандартный порт Postgres
}

def manage_postgres():
    try:
        # 1. Подключение
        conn = psycopg2.connect(**config)
        cursor = conn.cursor()

        # 2. Создание таблицы (используем SERIAL для автоинкремента)
        cursor.execute('''
            CREATE TABLE IF NOT EXISTS products (
                id SERIAL PRIMARY KEY,
                name VARCHAR(255) NOT NULL,
                price NUMERIC(10, 2),
                specs JSONB,  -- Продвинутая фишка: храним характеристики как объект!
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            );
        ''')

        # 3. Добавление данных (INSERT)
        # Обрати внимание на %s — это стандарт защиты в psycopg2
        sql = "INSERT INTO products (name, price, specs) VALUES (%s, %s, %s)"
        data = ("iPhone 15", 85000.50, '{"color": "black", "memory": "256GB"}')
        cursor.execute(sql, data)

        conn.commit()
        print("Данные успешно добавлены в PostgreSQL!")

        # 4. Чтение (SELECT)
        cursor.execute("SELECT name, price, specs FROM products")
        for name, price, specs in cursor.fetchall():
            print(f"Товар: {name} | Цена: {price} | Характеристики: {specs}")

        cursor.close()
        conn.close()

    except Exception as error:
        print(f"Ошибка при работе с PostgreSQL: {error}")

if __name__ == "__main__":
    manage_postgres()
