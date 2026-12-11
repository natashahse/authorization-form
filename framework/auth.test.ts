import { describe, it, expect } from "vitest";
import { validateEmail, checkLogin } from "./auth";

describe("Проверка электронной почты", () => {
    it("Корректная почта", () => {
        expect(validateEmail("vsemprivet@mail.ru")).toBe(true);
    });

    it("Пустая почта", () => {
        expect(validateEmail("")).toBe(false);
    });

    it("Почта без символа @", () => {
        expect(validateEmail("vsemprivetmail.ru")).toBe(false);
    });

    it("Почта без домена", () => {
        expect(validateEmail("vsemprivet@")).toBe(false);
    });

    it("Почта с пробелами", () => {
        expect(validateEmail("vsem privet@mail.ru")).toBe(false);
    });
});

describe("Проверка авторизации", () => {
    it("Правильный логин и пароль", () => {
        expect(checkLogin("vsemprivet@mail.ru", "6767")).toBeNull();
    });

    it("Неправильный пароль", () => {
        expect(checkLogin("vsemprivet@mail.ru", "1234")).toBe("Неверная почта или пароль");
    });

    it("Неправильный логин", () => {
        expect(checkLogin("test@mail.ru", "6767")).toBe("Неверная почта или пароль");
    });

    it("Короткий пароль", () => {
        expect(checkLogin("vsemprivet@mail.ru", "12")).toBe(
            "Пароль должен содержать минимум 4 символа"
        );
    });

    it("Пустой пароль", () => {
        expect(checkLogin("vsemprivet@mail.ru", "")).toBe(
            "Пароль должен содержать минимум 4 символа"
        );
    });

    it("Некорректная почта", () => {
        expect(checkLogin("vsemprivet", "6767")).toBe("Введите корректную электронную почту");
    });
});
