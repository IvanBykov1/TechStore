// 1. База данных товаров
const products = [
    { id: 1, name: "Смартфон X", specs: "6.1', 128GB, iOS", price: 45000, img: "https://placeholder.com" },
    { id: 2, name: "Наушники Pro", specs: "ANC, Bluetooth 5.3", price: 12000, img: "https://placeholder.com" },
    { id: 3, name: "Смарт-часы 5", specs: "OLED, GPS, Water Resistant", price: 22000, img: "https://placeholder.com" },
    { id: 4, name: "Ультрабук Air", specs: "13.6', M2, 8GB, 256GB", price: 95000, img: "https://placeholder.com" },
    { id: 5, name: "Монитор 4K", specs: "27', IPS, 144Hz", price: 30000, img: "https://placeholder.com" },
    { id: 6, name: "Товар года", specs: "Национальная премия популярности", price: 1000, img: "https://tildacdn.com" }
];

// 2. Инициализация корзины (берем из памяти или создаем пустую)
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// 3. Функция отрисовки товаров на странице
function renderProducts() {
    const productList = document.getElementById('product-list');
    if (!productList) return;

    productList.innerHTML = products.map(product => `
        <div class="product-card">
            <img src="${product.img}" alt="${product.name}" class="product-image">
            <h2 class="product-title">${product.name}</h2>
            <p class="product-desc">${product.specs}</p>
            <div class="product-price">${product.price.toLocaleString()} ₽</div>
            <!-- Важно: id="btn-${product.id}" нужен для смены текста на кнопке -->
            <button id="btn-${product.id}" class="btn-add" onclick="addToCart(${product.id})">
                В корзину
            </button>
        </div>
    `).join('');
}

// 4. Логика добавления товара
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const cartItem = cart.find(item => item.id === productId);

    if (cartItem) {
        cartItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    // Сохраняем и обновляем счетчик
    saveCart();
    
    // Визуальный эффект на кнопке
    animateButton(productId);
}

// 5. Визуальный эффект: смена текста на кнопке
function animateButton(productId) {
    const btn = document.getElementById(`btn-${productId}`);
    if (!btn) return;

    const originalText = btn.textContent;
    btn.textContent = 'Добавлено! ✓';
    btn.style.backgroundColor = '#2ecc71'; // Меняем на ярко-зеленый

    setTimeout(() => {
        btn.textContent = originalText;
        btn.style.backgroundColor = ''; // Возвращаем исходный цвет из CSS
    }, 1000);
}

// 6. Обновление счетчика товаров (цифра на иконке корзины)
function updateCartCounter() {
    const counter = document.getElementById('cart-count');
    if (counter) {
        // Считаем сумму всех quantity в массиве cart
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        counter.textContent = totalItems;
    }
}

// 7. Сохранение в LocalStorage
function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCounter();
}

// 8. Запуск при загрузке страницы
document.addEventListener('DOMContentLoaded', () => {
    renderProducts();      // Отрисовываем товары
    updateCartCounter();   // Ставим правильное число в корзину сразу
});
