// 1. Данные о товарах
const products = [
    { id: 1, name: "Смартфон X", specs: "6.1', 128GB, iOS", price: 45000 },
    { id: 2, name: "Наушники Pro", specs: "ANC, Bluetooth 5.3", price: 12000 },
    { id: 3, name: "Смарт-часы 5", specs: "OLED, GPS, Water Resistant", price: 22000 },
    { id: 4, name: "Ультрабук Air", specs: "13.6', M2, 8GB, 256GB", price: 95000 },
    { id: 5, name: "Монитор 4K", specs: "27', IPS, 144Hz", price: 30000 },
    { id: 6, name: "Кофемашина Pro", specs: "15 бар, капучинатор", price: 42000 }
];

// Загружаем корзину из памяти браузера
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// 2. Функция отрисовки таблицы товаров (для catalog.html)
function renderProducts() {
    const productList = document.getElementById('product-list');
    if (!productList) return;

    productList.innerHTML = products.map(product => `
        <tr>
            <td>${product.name}</td>
            <td>${product.specs}</td>
            <td>${product.price.toLocaleString()} ₽</td>
            <td>
                <button class="buy-btn" onclick="addToCart(${product.id})">В корзину</button>
            </td>
        </tr>
    `).join('');
}

// 3. Логика корзины
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const cartItem = cart.find(item => item.id === productId);

    if (cartItem) {
        cartItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    
    saveAndRefresh();
    alert('Товар добавлен в корзину!');
}

function removeFromCart(index) {
    cart.splice(index, 1);
    saveAndRefresh();
}

function clearCart() {
    cart = [];
    saveAndRefresh();
}

// Универсальная функция для сохранения и обновления экрана
function saveAndRefresh() {
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartUI();
}

function updateCartUI() {
    const cartItemsElement = document.getElementById('cart-items');
    const totalPriceElement = document.getElementById('total-price');
    
    // Если мы не на странице с корзиной, выходим
    if (!cartItemsElement || !totalPriceElement) return; 

    if (cart.length === 0) {
        cartItemsElement.innerHTML = '<p>Корзина пуста</p>';
        totalPriceElement.textContent = '0';
        return;
    }

    cartItemsElement.innerHTML = cart.map((item, index) => `
        <div class="cart-item">
            <span>${item.name} (x${item.quantity})</span> - 
            <strong>${(item.price * item.quantity).toLocaleString()} ₽</strong>
            <button onclick="removeFromCart(${index})">❌</button>
        </div>
    `).join('');

    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    totalPriceElement.textContent = total.toLocaleString();
}

// 4. Инициализация при загрузке
document.addEventListener('DOMContentLoaded', () => {
    renderProducts();
    updateCartUI();

    // Слушатель для кнопки оформления заказа
    const checkoutBtn = document.querySelector('.checkout-btn');
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', () => {
            if (cart.length === 0) {
                alert("Ваша корзина пуста!");
            } else {
                const total = document.getElementById('total-price').textContent;
                alert(`Спасибо! Ваш заказ на сумму ${total} ₽ успешно оформлен.`);
                clearCart();
            }
        });
    }
});