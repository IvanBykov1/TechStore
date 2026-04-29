from pymongo import MongoClient

# 1. Подключение к локальному серверу MongoDB
client = MongoClient('mongodb://localhost:27017/')

# 2. Создаем (или подключаемся) базу данных
db = client['tech_store_db']

# 3. Создаем коллекцию (аналог таблицы)
products_collection = db['products']

def manage_mongo():
    # Очистим коллекцию для теста
    products_collection.delete_many({})

    # 4. Добавление данных (Документов)
    # Заметь: структура у товаров может быть РАЗНОЙ
    items = [
        {
            "name": "iPhone 15",
            "price": 85000,
            "tags": ["phone", "apple"],
            "features": {"color": "Blue", "storage": "256GB"} # Вложенный объект
        },
        {
            "name": "Игровой коврик",
            "price": 1500,
            "material": "Rubber",
            "size": "XL" # Совсем другие поля!
        }
    ]

    # Вставляем данные
    result = products_collection.insert_many(items)
    print(f"Добавлено документов с ID: {result.inserted_ids}")

    # 5. Поиск (SELECT)
    print("\n--- Поиск всех телефонов ---")
    # Ищем товары, у которых в тегах есть "phone"
    query = {"tags": "phone"}
    phones = products_collection.find(query)

    for p in phones:
        print(f"Найдено: {p['name']} - {p['price']} руб.")

    # 6. Обновление (UPDATE)
    products_collection.update_one(
        {"name": "iPhone 15"},
        {"$set": {"price": 80000}} # Снижаем цену
    )

    client.close()

if __name__ == "__main__":
    manage_mongo()
