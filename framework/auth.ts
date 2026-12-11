export const correctEmail = "vsemprivet@mail.ru";
export const correctPassword = "6767";

export function validateEmail(value: string): boolean {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export function checkLogin(login: string, pass: string): string | null {
    if (!validateEmail(login)) {
        return "Введите корректную электронную почту";
    }

    if (pass.length < 4) {
        return "Пароль должен содержать минимум 4 символа";
    }

    if (login !== correctEmail || pass !== correctPassword) {
        return "Неверная почта или пароль";
    }

    return null;
}
