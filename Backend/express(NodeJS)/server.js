const express = require('express');
const path = require('path');
const app = express();

// Данные (в будущем будут из БД)
const products = [
    { id: 1, name: "Смартфон X", price: 45000 },
    { id: 2, name: "Ноутбук Pro", price: 95000 }
];

// Настройка статики (чтобы работали CSS и JS)
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.json()); // Чтобы сервер понимал JSON в запросах

// Маршруты
app.get('/api/products', (req, res) => {
    res.json(products);
});

// Отправка главного файла
app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Сервер летит на http://localhost:${PORT}`));
