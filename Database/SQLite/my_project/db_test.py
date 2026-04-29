import sqlite3

def test_queries():
    conn = sqlite3.connect('my_shop.db')
    cursor = conn.cursor()

    print("=== ВСЕ ТОВАРЫ В БАЗЕ ===")
    cursor.execute("SELECT * FROM products")
    rows = cursor.fetchall()
    for row in rows:
        print(row)

    print("\n=== ТОВАРЫ ДОРОЖЕ 20 000 РУБ. ===")
    cursor.execute("SELECT name, price FROM products WHERE price > 20000 ORDER BY price DESC")
    expensive_items = cursor.fetchall()
    for item in expensive_items:
        print(f"Модель: {item[0]} | Цена: {item[1]} руб.")

    conn.close()

if __name__ == '__main__':
    test_queries()
