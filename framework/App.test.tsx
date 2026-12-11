import { describe, it, expect, beforeEach, afterEach } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "./App";

beforeEach(() => {
    localStorage.clear();
    sessionStorage.clear();
});

afterEach(() => {
    cleanup();
});

async function fillForm(email: string, password: string) {
    const user = userEvent.setup();

    await user.type(screen.getByLabelText("Электронная почта"), email);
    await user.type(screen.getByLabelText("Пароль"), password);

    return user;
}

describe("Форма авторизации", () => {
    it("Отображение формы", () => {
        render(<App />);

        expect(screen.getByLabelText("Электронная почта")).toBeTruthy();
        expect(screen.getByLabelText("Пароль")).toBeTruthy();
        expect(screen.getByRole("button", { name: "Войти" })).toBeTruthy();
    });

    it("Успешная авторизация", async () => {
        render(<App />);

        const user = await fillForm("vsemprivet@mail.ru", "6767");

        await user.click(screen.getByRole("button", { name: "Войти" }));

        expect(screen.getByText("Вы успешно вошли!")).toBeTruthy();
        expect(sessionStorage.getItem("museEmail")).toBe("vsemprivet@mail.ru");
        expect(sessionStorage.getItem("musePassword")).toBe("6767");
        expect(localStorage.getItem("musePassword")).toBeNull();
    });

    it("Некорректная почта", async () => {
        render(<App />);

        const user = await fillForm("test", "6767");

        await user.click(screen.getByRole("button", { name: "Войти" }));

        expect(screen.getByText("Введите корректную электронную почту")).toBeTruthy();
    });

    it("Неверный пароль", async () => {
        render(<App />);

        const user = await fillForm("vsemprivet@mail.ru", "1234");

        await user.click(screen.getByRole("button", { name: "Войти" }));

        expect(screen.getByText("Неверная почта или пароль")).toBeTruthy();
        expect(localStorage.getItem("musePassword")).toBeNull();
        expect(sessionStorage.getItem("musePassword")).toBeNull();
    });

    it("Короткий пароль", async () => {
        render(<App />);

        const user = await fillForm("vsemprivet@mail.ru", "12");

        await user.click(screen.getByRole("button", { name: "Войти" }));

        expect(screen.getByText("Пароль должен содержать минимум 4 символа")).toBeTruthy();
    });

    it("Показ и скрытие пароля", async () => {
        const user = userEvent.setup();

        render(<App />);

        const password = screen.getByLabelText("Пароль");

        expect(password.getAttribute("type")).toBe("password");

        await user.click(screen.getByRole("button", { name: "Показать пароль" }));

        expect(password.getAttribute("type")).toBe("text");

        await user.click(screen.getByRole("button", { name: "Скрыть пароль" }));

        expect(password.getAttribute("type")).toBe("password");
    });

    it("Запоминание пользователя", async () => {
        render(<App />);

        const user = await fillForm("vsemprivet@mail.ru", "6767");

        await user.click(screen.getByLabelText("Запомнить меня"));
        await user.click(screen.getByRole("button", { name: "Войти" }));

        expect(localStorage.getItem("museEmail")).toBe("vsemprivet@mail.ru");
        expect(localStorage.getItem("musePassword")).toBe("6767");
        expect(sessionStorage.getItem("musePassword")).toBeNull();
        expect(sessionStorage.getItem("museEmail")).toBeNull();
    });

    it("Восстановление сохраненной сессии", () => {
        localStorage.setItem("museEmail", "vsemprivet@mail.ru");
        localStorage.setItem("musePassword", "6767");

        render(<App />);

        expect(screen.getByLabelText("Электронная почта")).toHaveProperty(
            "value",
            "vsemprivet@mail.ru"
        );

        expect(screen.getByLabelText("Пароль")).toHaveProperty("value", "6767");
        expect(screen.getByLabelText("Пароль")).toHaveProperty("type", "password");
        expect(screen.getByLabelText("Запомнить меня")).toHaveProperty("checked", true);
        expect(screen.getByText("Сессия сохранена")).toBeTruthy();
    });

    it("Восстановление данных из sessionStorage", () => {
        sessionStorage.setItem("museEmail", "vsemprivet@mail.ru");
        sessionStorage.setItem("musePassword", "6767");

        render(<App />);

        expect(screen.getByLabelText("Электронная почта")).toHaveProperty(
            "value",
            "vsemprivet@mail.ru"
        );
        expect(screen.getByLabelText("Пароль")).toHaveProperty("value", "6767");
        expect(screen.getByLabelText("Запомнить меня")).toHaveProperty("checked", false);
    });

    it("Удаление сохраненных данных", async () => {
        const user = userEvent.setup();
        localStorage.setItem("museEmail", "vsemprivet@mail.ru");
        localStorage.setItem("musePassword", "6767");

        render(<App />);
        await user.click(screen.getByLabelText("Запомнить меня"));

        for (const storage of [localStorage, sessionStorage]) {
            expect(storage.getItem("museEmail")).toBeNull();
            expect(storage.getItem("musePassword")).toBeNull();
        }
    });

    it("Неполная или неверная пара не восстанавливается", () => {
        localStorage.setItem("museEmail", "vsemprivet@mail.ru");
        sessionStorage.setItem("museEmail", "vsemprivet@mail.ru");
        sessionStorage.setItem("musePassword", "1234");

        render(<App />);

        expect(screen.getByLabelText("Электронная почта")).toHaveProperty("value", "");
        expect(screen.getByLabelText("Пароль")).toHaveProperty("value", "");
    });

    it("Социальные кнопки", async () => {
        const user = userEvent.setup();

        render(<App />);

        await user.click(
            screen.getByRole("button", {
                name: "Продолжить с Google"
            })
        );

        expect(screen.getByText("Вход через Google пока недоступен")).toBeTruthy();

        await user.click(
            screen.getByRole("button", {
                name: "Продолжить с VK"
            })
        );

        expect(screen.getByText("Вход через VK пока недоступен")).toBeTruthy();
    });

    it("Пасхалка", async () => {
        const user = userEvent.setup();

        render(<App />);

        await user.click(screen.getByRole("button", { name: "MUSE" }));

        expect(screen.getByText("MUSE — искусство быть собой.")).toBeTruthy();
    });
});
