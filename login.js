// Переключение видимости пароля
const togglePassword = document.getElementById('togglePassword');
const passwordInput = document.getElementById('password');

if (togglePassword && passwordInput) {
    togglePassword.addEventListener('click', function() {
        const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
        passwordInput.setAttribute('type', type);
        this.textContent = type === 'password' ? 'Показать' : 'Скрыть';
    });
}

// Обработка формы
const loginForm = document.getElementById('loginForm');

if (loginForm) {
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const username = document.getElementById('username').value;
        const password = document.getElementById('password').value;
        
        // Здесь обычно будет отправка данных на сервер
        alert(`Логин: ${username}\nПароль: ${password}`);
        
        // Очистка формы после "отправки"
        // loginForm.reset();
    });
}

// Мобильное меню (если нужно на этой странице)
const toggle = document.getElementById('menu-toggle');
const nav = document.querySelector('.nav');

if (toggle && nav) {
    toggle.addEventListener('click', () => {
        nav.classList.toggle('active');
    });
}