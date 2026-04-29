import mysql.connector

# 1. Параметры подключения к серверу
config = {
    'user': 'root',         # Стандартный логин в MySQL
    'password': '',         # Если ставил пароль — впиши сюда
    'host': '127.0.0.1',    # Локальный сервер
    'database': 'tech_shop_db' 
}

def init_mysql():
    try:
        # Подключаемся к серверу
        conn = mysql.connector.connect(
            host=config['host'],
            user=config['user'],
            password=config['password']
        )
        cursor = conn.cursor()

        # Создаем базу данных, если её нет
        cursor.execute("CREATE DATABASE IF NOT EXISTS tech_shop_db")
        cursor.execute("USE tech_shop_db")

        # Создаем таблицу
        cursor.execute('''
            CREATE TABLE IF NOT EXISTS products (
                id INT AUTO_INCREMENT PRIMARY KEY,
                name VARCHAR(255) NOT NULL,
                price INT,
                category VARCHAR(100)
            )
        ''')
        print("База данных и таблица MySQL готовы!")
        
        # Добавляем пробный товар
        sql = "INSERT INTO products (name, price, category) VALUES (%s, %s, %s)"
        val = ("Игровой ноутбук", 120000, "laptop")
        cursor.execute(sql, val)
        
        conn.commit()
        print("Тестовый товар добавлен.")

        # Проверяем (SELECT)
        cursor.execute("SELECT * FROM products")
        for row in cursor.fetchall():
            print(row)

        cursor.close()
        conn.close()

    except mysql.connector.Error as err:
        print(f"Ошибка MySQL: {err}")

if __name__ == "__main__":
    init_mysql()
