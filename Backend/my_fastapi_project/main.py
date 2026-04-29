from fastapi import FastAPI, Request
from fastapi.responses import HTMLResponse
from fastapi.staticfiles import StaticFiles
from fastapi.templating import Jinja2Templates

app = FastAPI()

# Подключаем статику (CSS/JS)
app.mount("/static", StaticFiles(directory="static"), name="static")
templates = Jinja2Templates(directory="templates")

# Твоя база данных (пока массив)
products = [
    {"id": 1, "name": "Смартфон X", "price": 45000},
    {"id": 2, "name": "Ноутбук Pro", "price": 95000},
]

@app.get("/", response_class=HTMLResponse)
async def read_item(request: Request):
    return templates.TemplateResponse("index.html", {"request": request, "products": products})

# API для корзины (чтобы фронтенд мог получать данные)
@app.get("/api/products")
async def get_products():
    return products
