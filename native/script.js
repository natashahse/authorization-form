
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

    saveSession(login);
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

function saveSession(login) {
    localStorage.removeItem("museEmail");
    sessionStorage.removeItem("museEmail");

    if (remember.checked) {
        localStorage.setItem("museEmail", login);
    } else {
        sessionStorage.setItem("museEmail", login);
    }
}

// Восстановление сессии

function restoreSession() {
    const savedEmail = localStorage.getItem("museEmail");
    const sessionEmail = sessionStorage.getItem("museEmail");

    if (savedEmail) {
        email.value = savedEmail;
        remember.checked = true;
        showMessage("Сессия сохранена");
    } else if (sessionEmail) {
        email.value = sessionEmail;
        showMessage("Сессия сохранена");
    }
}

// Удаление сохраненных данных

remember.addEventListener("change", () => {
    if (!remember.checked) {
        localStorage.removeItem("museEmail");
        sessionStorage.removeItem("museEmail");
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
