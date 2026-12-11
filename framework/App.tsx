import { useState } from "react";
import type { FormEvent } from "react";
import { checkLogin } from "./auth";
import { SocialButton, FormField, PasswordToggle } from "./components";

type MessageType = "" | "error" | "success";

type Message = {
    text: string;
    type: MessageType;
};

export default function App() {
    const [email, setEmail] = useState(
        () => localStorage.getItem("museEmail") || sessionStorage.getItem("museEmail") || ""
    );

    const [password, setPassword] = useState("");
    const [visible, setVisible] = useState(false);

    const [remember, setRemember] = useState(() => Boolean(localStorage.getItem("museEmail")));

    const [message, setMessage] = useState<Message>({
        text: email ? "Сессия сохранена" : "",
        type: ""
    });

    function showMessage(text: string, type: MessageType = "") {
        setMessage({ text, type });
    }

    function clearSession() {
        localStorage.removeItem("museEmail");
        sessionStorage.removeItem("museEmail");
    }

    function saveSession(login: string) {
        clearSession();

        if (remember) {
            localStorage.setItem("museEmail", login);
        } else {
            sessionStorage.setItem("museEmail", login);
        }
    }

    function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();

        const login = email.trim();
        const error = checkLogin(login, password);

        if (error !== null) {
            showMessage(error, "error");
            return;
        }

        saveSession(login);
        showMessage("Вы успешно вошли!", "success");
    }

    function handleRemember(checked: boolean) {
        setRemember(checked);

        if (!checked) {
            clearSession();
            showMessage("");
        }
    }

    return (
        <>
            <header className="header">
                <button
                    type="button"
                    className="logo"
                    id="logo"
                    onClick={() => showMessage("MUSE — искусство быть собой.")}
                >
                    MUSE
                </button>

                <span className="studio">BEAUTY STUDIO</span>
            </header>

            <main>
                <section className="login-section" aria-labelledby="login-title">
                    <p className="subtitle">ЛИЧНЫЙ АККАУНТ</p>
                    <h1 id="login-title">Вход</h1>

                    <div className="social-buttons">
                        <SocialButton
                            onClick={() => showMessage("Вход через Google пока недоступен")}
                        >
                            Продолжить с Google
                        </SocialButton>

                        <SocialButton onClick={() => showMessage("Вход через VK пока недоступен")}>
                            Продолжить с VK
                        </SocialButton>
                    </div>

                    <div className="separator">
                        <span>или</span>
                    </div>

                    <form id="login-form" method="post" noValidate onSubmit={handleSubmit}>
                        <FormField id="email" label="Электронная почта">
                            <input
                                type="email"
                                id="email"
                                name="email"
                                placeholder="vsemprivet@mail.ru"
                                autoComplete="username"
                                value={email}
                                required
                                onChange={(event) => {
                                    setEmail(event.target.value);
                                    showMessage("");
                                }}
                            />
                        </FormField>

                        <FormField id="password" label="Пароль">
                            <div className="password-wrapper">
                                <input
                                    type={visible ? "text" : "password"}
                                    id="password"
                                    name="password"
                                    placeholder="••••••••"
                                    autoComplete="current-password"
                                    value={password}
                                    required
                                    onChange={(event) => {
                                        setPassword(event.target.value);
                                        showMessage("");
                                    }}
                                />

                                <PasswordToggle
                                    visible={visible}
                                    onClick={() => setVisible((previous) => !previous)}
                                />
                            </div>
                        </FormField>

                        <label className="remember">
                            <input
                                type="checkbox"
                                id="remember"
                                name="remember"
                                checked={remember}
                                onChange={(event) => handleRemember(event.target.checked)}
                            />
                            Запомнить меня
                        </label>

                        <button type="submit" className="login-button">
                            Войти
                        </button>

                        <p id="login-message" className={message.type} aria-live="polite">
                            {message.text}
                        </p>
                    </form>
                </section>
            </main>

            <footer className="footer">
                <p>MUSE BEAUTY STUDIO</p>
            </footer>
        </>
    );
}
