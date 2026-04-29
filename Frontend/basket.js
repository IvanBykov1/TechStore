// 1. Инициализация данных из LocalStorage
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// 2. Основная функция отрисовки страницы корзины
function renderBasketPage() {
    const tableBody = document.getElementById('basket-table-body');
    const totalElement = document.getElementById('basket-total');
    const basketContent = document.getElementById('basket-content');
    const emptyMsg = document.getElementById('empty-cart');

    // Если мы не на странице корзины (например, на контактах), прерываем выполнение
    if (!tableBody) return;

    // Проверяем, пуста ли корзина
    if (cart.length === 0) {
        if (basketContent) basketContent.style.display = 'none';
        if (emptyMsg) emptyMsg.style.display = 'block';
        updateCartBadge(); // Обновляем бейдж, даже если пусто
        return;
    }

    // Если товары есть — показываем таблицу
    if (basketContent) basketContent.style.display = 'block';
    if (emptyMsg) emptyMsg.style.display = 'none';

    tableBody.innerHTML = '';
    let total = 0;

    cart.forEach((item, index) => {
        const itemTotal = item.price * (item.quantity || 1);
        total += itemTotal;

        tableBody.innerHTML += `
            <tr>
                <td class="item-name">${item.name}</td>
                <td>${(item.quantity || 1)} шт.</td>
                <td>${item.price.toLocaleString()} ₽</td>
                <td class="item-total">${itemTotal.toLocaleString()} ₽</td>
                <td><button class="btn-delete" onclick="removeItem(${index})">❌</button></td>
            </tr>`;
    });

    if (totalElement) totalElement.textContent = total.toLocaleString();
    updateCartBadge();
}

// 3. Удаление товара (уменьшает количество или удаляет строку)
window.removeItem = function(index) {
    if (cart[index].quantity > 1) {
        cart[index].quantity -= 1;
    } else {
        cart.splice(index, 1);
    }
    saveAndRefresh();
};

// 4. Очистка всей корзины
window.clearBasket = function() {
    if (confirm("Вы уверены, что хотите очистить корзину?")) {
        cart = [];
        saveAndRefresh();
    }
};

// 5. Оформление заказа
window.sendOrder = function() {
    if (cart.length === 0) {
        alert("Ваша корзина пуста!");
        return;
    }
    const total = document.getElementById('basket-total').textContent;
    alert(`Заказ на сумму ${total} ₽ оформлен! Спасибо за покупку.`);
    cart = [];
    saveAndRefresh();
};

// 6. Обновление бейджа (цифра на иконке корзины)
function updateCartBadge() {
    const badge = document.getElementById('cart-count'); 
    if (badge) {
        const totalItems = cart.reduce((sum, item) => sum + (item.quantity || 1), 0);
        badge.innerText = totalItems;
        badge.style.display = totalItems > 0 ? 'block' : 'none';
    }
}

// 7. Функция сохранения и перерисовки
function saveAndRefresh() {
    localStorage.setItem('cart', JSON.stringify(cart));
    renderBasketPage();
}

// 8. Запуск при загрузке страницы
document.addEventListener('DOMContentLoaded', renderBasketPage);
