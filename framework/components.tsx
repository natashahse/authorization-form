import type { ReactNode } from "react";

type ButtonProps = {
    children: ReactNode;
    onClick: () => void;
};

export function SocialButton({ children, onClick }: ButtonProps) {
    return (
        <button type="button" className="social-button" onClick={onClick}>
            {children}
        </button>
    );
}

type FieldProps = {
    id: string;
    label: string;
    children: ReactNode;
};

export function FormField({ id, label, children }: FieldProps) {
    return (
        <div className="form-group">
            <label htmlFor={id}>{label}</label>
            {children}
        </div>
    );
}

type ToggleProps = {
    visible: boolean;
    onClick: () => void;
};

export function PasswordToggle({ visible, onClick }: ToggleProps) {
    return (
        <button
            type="button"
            id="toggle-password"
            aria-label={visible ? "Скрыть пароль" : "Показать пароль"}
            onClick={onClick}
        >
            <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                aria-hidden="true"
            >
                <path d="M2 12 Q12 -2 22 12 Q12 26 2 12 Z" />
                <circle cx="12" cy="12" r="3" />
            </svg>
        </button>
    );
}
