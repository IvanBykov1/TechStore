// ==========================================
// 1. БАЗА ДАННЫХ ТОВАРОВ
// ==========================================
const products = [
    { id: 1, name: "Смартфон X", price: 45000, category: "phone", img: "https://placeholder.com" },
    { id: 2, name: "Наушники Pro", price: 12000, category: "audio", img: "https://placeholder.com" },
    { id: 3, name: "Ультрабук Air", price: 95000, category: "laptop", img: "https://placeholder.com" },
    { id: 4, name: "Монитор 4K", price: 30000, category: "monitor", img: "https://placeholder.com" }
];

// ==========================================
// 2. ОБЪЕКТ УПРАВЛЕНИЯ КОРЗИНОЙ (AppCart)
// ==========================================
const AppCart = {
    // Получаем актуальные данные из LocalStorage
    get data() {
        return JSON.parse(localStorage.getItem('tech_cart')) || [];
    },

    // Сохраняем и перерисовываем всё
    save(cart) {
        localStorage.setItem('tech_cart', JSON.stringify(cart));
        this.render();
    },

    // Добавление товара
    add(id) {
        const product = products.find(p => p.id === id);
        if (!product) return;
        
        const cart = this.data;
        cart.push(product);
        this.save(cart);

        // Визуальный эффект на кнопке
        const btn = document.getElementById(`btn-${id}`);
        if (btn) {
            const originalText = btn.innerText;
            btn.innerText = 'Добавлено! ✅';
            btn.style.background = '#28a745';
            setTimeout(() => {
                btn.innerText = originalText;
                btn.style.background = '';
            }, 1000);
        }
    },

    // Удаление товара
    remove(index) {
        const cart = this.data;
        cart.splice(index, 1);
        this.save(cart);
    },

    // Отрисовка всех элементов интерфейса
    render() {
        const cart = this.data;
        let total = 0;
        let htmlContent = '';

        // Находим элементы на разных страницах
        const modalList = document.getElementById('cart-items');
        const modalTotal = document.getElementById('total-price');
        const tableBody = document.getElementById('basket-table-body');
        const basketTotal = document.getElementById('basket-total');
        const badge = document.getElementById('cart-count');

        // Считаем итоги и генерируем HTML
        cart.forEach((item, index) => {
            total += item.price;
            htmlContent += `
                <div class="cart-item" style="display:flex; justify-content:space-between; margin-bottom:10px;">
                    <span>${item.name} — ${item.price.toLocaleString()} ₽</span>
                    <button onclick="AppCart.remove(${index})" style="cursor:pointer; border:none; background:none;">❌</button>
                </div>`;
        });

        // Обновляем бейдж (счетчик) в шапке
        if (badge) badge.innerText = cart.length;

        // Обновляем модальное окно
        if (modalList) modalList.innerHTML = cart.length ? htmlContent : 'Корзина пуста';
        if (modalTotal) modalTotal.innerText = total.toLocaleString();

        // Обновляем таблицу на странице basket.html
        if (tableBody) {
            tableBody.innerHTML = cart.length ? cart.map((item, index) => `
                <tr>
                    <td>${item.name}</td>
                    <td>${item.price.toLocaleString()} ₽</td>
                    <td><button onclick="AppCart.remove(${index})">Удалить</button></td>
                </tr>`).join('') : '<tr><td colspan="3">Корзина пуста</td></tr>';
        }
        if (basketTotal) basketTotal.innerText = total.toLocaleString();
    }
};

// ==========================================
// 3. ФУНКЦИИ ИНТЕРФЕЙСА (ПОИСК, ТЕМА, ФИЛЬТР)
// ==========================================

// Отрисовка витрины товаров
function renderProducts(filter = 'all') {
    const grid = document.getElementById('product-grid') || document.getElementById('grid');
    if (!grid) return;
    grid.innerHTML = '';

    const filtered = filter === 'all' ? products : products.filter(p => p.category === filter);

    filtered.forEach(item => {
        grid.innerHTML += `
            <div class="product-card" data-category="${item.category}">
                <img src="${item.img}" alt="${item.name}">
                <h3>${item.name}</h3>
                <p class="price">${item.price.toLocaleString()} ₽</p>
                <button id="btn-${item.id}" class="btn-add" onclick="AppCart.add(${item.id})">В корзину</button>
            </div>`;
    });
}

// Поиск по названию
function searchProducts() {
    const input = document.getElementById('search-input').value.toLowerCase();
    const cards = document.querySelectorAll('.product-card');
    cards.forEach(card => {
        const title = card.querySelector('h3').innerText.toLowerCase();
        card.style.display = title.includes(input) ? 'block' : 'none';
    });
}

// Переключение темы
function initTheme() {
    const themeBtn = document.getElementById('theme-toggle');
    const savedTheme = localStorage.getItem('theme');

    if (savedTheme === 'dark') document.documentElement.setAttribute('data-theme', 'dark');

    if (themeBtn) {
        themeBtn.addEventListener('click', () => {
            let currentTheme = document.documentElement.getAttribute('data-theme');
            if (currentTheme === 'dark') {
                document.documentElement.removeAttribute('data-theme');
                localStorage.setItem('theme', 'light');
            } else {
                document.documentElement.setAttribute('data-theme', 'dark');
                localStorage.setItem('theme', 'dark');
            }
        });
    }
}

// ==========================================
// 4. ИНИЦИАЛИЗАЦИЯ И ОФОРМЛЕНИЕ
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
    renderProducts();
    AppCart.render();
    initTheme();

    // Оформление заказа
    const checkoutBtn = document.querySelector('.checkout-btn');
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', () => {
            const cart = AppCart.data;
            if (cart.length === 0) return alert("Корзина пуста!");

            let message = "📦 Ваш заказ:\n";
            let total = cart.reduce((s, i) => s + i.price, 0);
            
            cart.forEach((item, idx) => message += `${idx + 1}. ${item.name} - ${item.price} ₽\n`);
            
            alert(`${message}\nИтого: ${total.toLocaleString()} ₽\n\n✅ Заказ оформлен!`);
            AppCart.save([]); // Очищаем после покупки
        });
    }
});

// Глобальная функция для кнопок фильтра в HTML
window.filterProducts = (category) => renderProducts(category);
