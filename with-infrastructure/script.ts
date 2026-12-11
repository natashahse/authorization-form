
function getElement<T extends HTMLElement>(
    id: string,
    elementType: new () => T
): T {
    const element = document.getElementById(id);

    if (!(element instanceof elementType)) {
        throw new Error(`Элемент ${id} не найден или имеет неверный тип`);
    }

    return element;
}

const form = getElement("login-form", HTMLFormElement);
const email = getElement("email", HTMLInputElement);
const password = getElement("password", HTMLInputElement);
const message = getElement("login-message", HTMLParagraphElement);
const toggle = getElement("toggle-password", HTMLButtonElement);
const remember = getElement("remember", HTMLInputElement);

const correctEmail: string = "vsemprivet@mail.ru";
const correctPassword: string = "6767";

type MessageType = "" | "error" | "success";

form.noValidate = true;

function validateEmail(value: string): boolean {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function showMessage(text: string, type: MessageType = ""): void {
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

toggle.addEventListener("click", () => {
    if (password.type === "password") {
        password.type = "text";
        toggle.setAttribute("aria-label", "Скрыть пароль");
    } else {
        password.type = "password";
        toggle.setAttribute("aria-label", "Показать пароль");
    }
});

const google = getElement("google-button", HTMLButtonElement);
const vk = getElement("vk-button", HTMLButtonElement);

google.addEventListener("click", () => {
    showMessage("Вход через Google пока недоступен");
});

vk.addEventListener("click", () => {
    showMessage("Вход через VK пока недоступен");
});

email.addEventListener("input", () => {
    showMessage("");
});

password.addEventListener("input", () => {
    showMessage("");
});

function saveSession(login: string): void {
    localStorage.removeItem("museEmail");
    sessionStorage.removeItem("museEmail");

    if (remember.checked) {
        localStorage.setItem("museEmail", login);
    } else {
        sessionStorage.setItem("museEmail", login);
    }
}

function restoreSession(): void {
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

remember.addEventListener("change", () => {
    if (!remember.checked) {
        localStorage.removeItem("museEmail");
        sessionStorage.removeItem("museEmail");
        showMessage("");
    }
});

restoreSession();

const logo = getElement("logo", HTMLButtonElement);

logo.addEventListener("click", () => {
    showMessage("MUSE — искусство быть собой.");
});
