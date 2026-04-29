document.addEventListener('DOMContentLoaded', () => {
    // 1. Находим форму и блок для ошибок по ID из твоего HTML
    const regForm = document.getElementById('reg-form');
    const errorMsg = document.getElementById('error-msg');

    if (!regForm) return;

    // 2. Слушаем отправку формы
    regForm.addEventListener('submit', function(e) {
        e.preventDefault(); // Чтобы страница не перезагружалась

        // Получаем значения полей
        const name = document.getElementById('reg-name').value.trim();
        const email = document.getElementById('reg-email').value.trim();
        const password = document.getElementById('reg-password').value;
        const confirm = document.getElementById('confirm-password').value;

        // 3. Валидация (проверки)
        if (password !== confirm) {
            showError("Пароли не совпадают!");
            return;
        }

        if (password.length < 6) {
            showError("Пароль должен быть не менее 6 символов");
            return;
        }

        // 4. Работа с LocalStorage (база данных пользователей)
        let users = JSON.parse(localStorage.getItem('users')) || [];

        // Проверяем, не занят ли email
        const userExists = users.find(u => u.email === email);
        if (userExists) {
            showError("Пользователь с таким email уже существует!");
            return;
        }

        // 5. Создаем и сохраняем нового пользователя
        const newUser = {
            name: name,
            email: email,
            password: password // В учебных целях храним так
        };

        users.push(newUser);
        localStorage.setItem('users', JSON.stringify(users));

        // Сохраняем "текущего вошедшего пользователя", чтобы сайт его узнавал
        localStorage.setItem('currentUser', JSON.stringify(newUser));

        alert(`Регистрация прошла успешно! Добро пожаловать, ${name}.`);
        
        // 6. Переходим на главную
        window.location.href = "index.html"; 
    });

    // Функция для показа ошибок в красном блоке
    function showError(text) {
        if (errorMsg) {
            errorMsg.innerText = text;
            errorMsg.style.display = 'block';
            
            // Скрываем ошибку через 3 секунды
            setTimeout(() => {
                errorMsg.style.display = 'none';
            }, 3000);
        } else {
            alert(text);
        }
    }
});
