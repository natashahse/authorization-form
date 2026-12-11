
const form = document.getElementById("login-form");
const email = document.getElementById("email");
const password = document.getElementById("password");
const message = document.getElementById("login-message");
const toggle = document.getElementById("toggle-password");
const remember = document.getElementById("remember");

const correctEmail = "vsemprivet@mail.ru";
const correctPassword = "6767";

form.noValidate = true;


function validateEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}


function showMessage(text, type = "") {
    message.textContent = text;
    message.className = type;
}

form.addEventListener("submit", (event) => {
    event.preventDefault();

    const login = email.value.trim();
    const pass = password.value;

    if (!validateEmail(login)) {
        showMessage("Введите корректную электронную почту", "error");
        return;
    }

    if (pass.length < 4) {
        showMessage("Пароль должен содержать минимум 4 символа", "error");
        return;
    }

    if (login !== correctEmail || pass !== correctPassword) {
        showMessage("Неверная почта или пароль", "error");
        return;
    }

    saveSession(login, pass);
    showMessage("Вы успешно вошли!", "success");
});

// Показать и скрыть пароль

toggle.addEventListener("click", () => {
    if (password.type === "password") {
        password.type = "text";
        toggle.setAttribute("aria-label", "Скрыть пароль");
    } else {
        password.type = "password";
        toggle.setAttribute("aria-label", "Показать пароль");
    }
});

// Вход через социальные сети

document.getElementById("google-button").addEventListener("click", () => {
    showMessage("Вход через Google пока недоступен");
});

document.getElementById("vk-button").addEventListener("click", () => {
    showMessage("Вход через VK пока недоступен");
});

// Очистка сообщений при вводе

email.addEventListener("input", () => {
    showMessage("");
});

password.addEventListener("input", () => {
    showMessage("");
});

// Сохранение сессии

function clearSession() {
    for (const storage of [localStorage, sessionStorage]) {
        storage.removeItem("museEmail");
        storage.removeItem("musePassword");
    }
}

function saveSession(login, pass) {
    clearSession();
    const storage = remember.checked ? localStorage : sessionStorage;
    storage.setItem("museEmail", login);
    storage.setItem("musePassword", pass);
}

function restoreSession() {
    for (const storage of [localStorage, sessionStorage]) {
        const savedEmail = storage.getItem("museEmail");
        const savedPassword = storage.getItem("musePassword");

        if (savedEmail && savedPassword && savedEmail === correctEmail && savedPassword === correctPassword) {
            email.value = savedEmail;
            password.value = savedPassword;
            remember.checked = storage === localStorage;
            showMessage("Сессия сохранена");
            return;
        }
    }
}

remember.addEventListener("change", () => {
    if (!remember.checked) {
        clearSession();
        showMessage("");
    }
});

restoreSession();

// Пасхалка

const logo = document.getElementById("logo");

if (logo) {
    logo.addEventListener("click", () => {
        showMessage("MUSE — искусство быть собой.");
    });
}
