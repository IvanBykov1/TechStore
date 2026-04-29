import logging
import os

# Создаем папку для логов, если её нет
if not os.path.exists('logs'):
    os.makedirs('logs')

# 1. Настройка для ОБЩИХ событий (app.log)
app_logger = logging.getLogger('app_logger')
app_logger.setLevel(logging.INFO)
app_handler = logging.FileHandler('logs/app.log', encoding='utf-8')
app_handler.setFormatter(logging.Formatter('%(asctime)s [%(levelname)s] %(message)s'))
app_logger.addHandler(app_handler)

# 2. Настройка для ОШИБОК (error.log)
error_logger = logging.getLogger('error_logger')
error_logger.setLevel(logging.ERROR)
error_handler = logging.FileHandler('logs/error.log', encoding='utf-8')
error_handler.setFormatter(logging.Formatter('%(asctime)s [%(levelname)s] PATH: %(pathname)s LINE: %(lineno)d - %(message)s'))
error_logger.addHandler(error_handler)

# 3. Настройка для ДОСТУПА (access.log)
access_logger = logging.getLogger('access_logger')
access_logger.setLevel(logging.INFO)
access_handler = logging.FileHandler('logs/access.log', encoding='utf-8')
access_handler.setFormatter(logging.Formatter('%(asctime)s - IP: %(clientip)s - URL: %(url)s'))
access_logger.addHandler(access_handler)

# Пример использования:
def test_logs():
    app_logger.info("Магазин запущен")
    access_logger.info("Вход на страницу", extra={'clientip': '192.168.1.1', 'url': '/catalog'})
    try:
        1 / 0
    except ZeroDivisionError:
        error_logger.error("Критический сбой при расчете цены")

if __name__ == "__main__":
    test_logs()
