// 1. Данные для страницы (их легко менять в одном месте)
const contactData = {
    phone: "+7 (900) 123-45-67",
    phoneRaw: "+79001234567",
    email: "info@tech-shop.ru",
    address: "г. Москва, ул. Примерная, д. 10",
    workTime: "Пн-Пт: 10:00 — 20:00"
};

// 2. Функция для отрисовки
function renderContactCard(containerId) {
    const container = document.getElementById(containerId);
    
    // Проверка, чтобы не было ошибок, если элемент не найден
    if (!container) return;

    container.innerHTML = `
        <section class="contact-card">
            <h2>Наши контакты</h2>
            
            <div class="contact-item">
                <span class="icon">📞</span>
                <div class="contact-info">
                    <strong>Телефон</strong>
                    <a href="tel:${contactData.phoneRaw}">${contactData.phone}</a>
                </div>
            </div>

            <div class="contact-item">
                <span class="icon">✉️</span>
                <div class="contact-info">
                    <strong>Электронная почта</strong>
                    <a href="mailto:${contactData.email}">${contactData.email}</a>
                </div>
            </div>

            <div class="contact-item">
                <span class="icon">📍</span>
                <div class="contact-info">
                    <strong>Адрес офиса</strong>
                    <span>${contactData.address}</span>
                </div>
            </div>

            <div class="contact-item">
                <span class="icon">⏰</span>
                <div class="contact-info">
                    <strong>Режим работы</strong>
                    <span>${contactData.workTime}</span>
                </div>
            </div>
        </section>
    `;
}

// 3. Запуск функции после загрузки страницы
document.addEventListener('DOMContentLoaded', () => {
    renderContactCard('contact-app');
});