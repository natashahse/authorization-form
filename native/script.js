
const form = document.getElementById("login-form");
const email = document.getElementById("email");
const password = document.getElementById("password");
const message = document.getElementById("login-message");
const toggle = document.getElementById("toggle-password");

const correctEmail = "vsemprivet@mail.ru";
const correctPassword = "6767";

form.noValidate = true;

function validateEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function showMessage(text) {
    message.textContent = text;
}

form.addEventListener("submit", (event) => {
    event.preventDefault();

    const login = email.value.trim();
    const pass = password.value;

    if (!validateEmail(login)) {
        showMessage("Введите корректную электронную почту");
        return;
    }

    if (pass.length < 4) {
        showMessage("Пароль должен содержать минимум 4 символа");
        return;
    }

    if (login !== correctEmail || pass !== correctPassword) {
        showMessage("Неверная почта или пароль");
        return;
    }

    showMessage("Вы успешно вошли!");
});

toggle.addEventListener("click", () => {
    if (password.type === "password") {
        password.type = "text";
        toggle.setAttribute("aria-label", "Скрыть пароль");
    } else {
        password.type = "password";
        toggle.setAttribute("aria-label", "Показать пароль");
    }
});

document.getElementById("google-button").addEventListener("click", () => {
    showMessage("Вход через Google пока недоступен");
});

document.getElementById("vk-button").addEventListener("click", () => {
    showMessage("Вход через VK пока недоступен");
});

email.addEventListener("input", () => {
    showMessage("");
});

password.addEventListener("input", () => {
    showMessage("");
});
