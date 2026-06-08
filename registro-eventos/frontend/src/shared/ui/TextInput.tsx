import { useId } from "react"

type TextInputProps = {
    id?: string,
    label: string,
    type: "text" | "email" | "password" | "number",
    name: string,
    value?: string | number,
    error?: string,
    disabled?: boolean,
    variant?: "primary" | "secondary" | "danger"
    onChange: (evt: React.ChangeEvent<HTMLInputElement>) => void
    inputRef?: React.RefObject<HTMLInputElement | null>
}

const TextInput = ({ inputRef, id, label, type, name, error, disabled = false, variant = "primary", value, onChange }: TextInputProps) => {

    const customId = useId();
    const inputId = id ?? customId

    const variants = {
        primary: "ring-gray focus:ring-primary",
        secondary: "ring-gray focus:ring-secondary",
        danger: "ring-error focus:ring-error"
    }

    const labelVariants = {
        primary: "peer-focus:text-primary",
        secondary: "peer-focus:text-secondary",
        danger: "peer-focus:text-error bg-",
    }

    return (
        <div className="input-container">
            <input
                ref={inputRef}
                id={inputId}
                type={type}
                name={name}
                disabled={disabled}
                value={value}
                onChange={onChange}
                placeholder=""
                className={`
                    input-field peer
                    ${variants[variant]}
                    ${error ? "ring-error focus:ring-error" : ""}
                    `}
            />

            <label
                htmlFor={inputId}
                className={`
                    input-label
                    peer-placeholder-shown:top-2
                    peer-placeholder-shown:scale-100
                    peer-placeholder-shown:text-gray-500
                    peer-focus:-top-3
                    peer-focus:scale-75
                    peer-focus:px-1
                    peer-focus:bg-lightGray
                    ${labelVariants[variant]}
                    ${error ? "text-error peer-focus:text-error" : ""}
                    `}
            >
                {label}
            </label>
            {error && (
                <span className="text-xs text-error mt-1 bloc ml-1" >{error}</span>
            )}
        </div>
    )
}

export default TextInput