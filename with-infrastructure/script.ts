import { checkLogin } from "./auth";

function getElement<T extends HTMLElement>(id: string, elementType: new () => T): T {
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

type MessageType = "" | "error" | "success";

form.noValidate = true;

function showMessage(text: string, type: MessageType = ""): void {
    message.textContent = text;
    message.className = type;
}

form.addEventListener("submit", (event) => {
    event.preventDefault();

    const login = email.value.trim();
    const pass = password.value;

    const error = checkLogin(login, pass);

    if (error !== null) {
        showMessage(error, "error");
        return;
    }

    saveSession(login, pass);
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

function clearSession(): void {
    for (const storage of [localStorage, sessionStorage]) {
        storage.removeItem("museEmail");
        storage.removeItem("musePassword");
    }
}

function saveSession(login: string, pass: string): void {
    clearSession();
    const storage = remember.checked ? localStorage : sessionStorage;
    storage.setItem("museEmail", login);
    storage.setItem("musePassword", pass);
}

function restoreSession(): void {
    for (const storage of [localStorage, sessionStorage]) {
        const savedEmail = storage.getItem("museEmail");
        const savedPassword = storage.getItem("musePassword");

        if (savedEmail && savedPassword && checkLogin(savedEmail, savedPassword) === null) {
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

const logo = getElement("logo", HTMLButtonElement);

logo.addEventListener("click", () => {
    showMessage("MUSE — искусство быть собой.");
});
