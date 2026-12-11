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
        expect(sessionStorage.getItem("museEmail")).toBeNull();
    });

    it("Восстановление сохраненной сессии", () => {
        localStorage.setItem("museEmail", "vsemprivet@mail.ru");

        render(<App />);

        expect(screen.getByLabelText("Электронная почта")).toHaveProperty(
            "value",
            "vsemprivet@mail.ru"
        );

        expect(screen.getByText("Сессия сохранена")).toBeTruthy();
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
