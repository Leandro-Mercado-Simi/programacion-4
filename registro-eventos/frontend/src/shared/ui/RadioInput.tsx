import { useId } from "react"

type RadioInputProps = {
    id?: string,
    label: string,
    name: string,
    value: string,
    checked: boolean,
    disabled?: boolean,
    variant?: "primary" | "secondary" | "danger",
    onChange?: (evt: React.ChangeEvent<HTMLInputElement>) => void
}

const RadioInput = ({ id, label, name, value, disabled = false, variant = "primary", checked, onChange }: RadioInputProps) => {

    const customId = useId();
    const radioId = id ?? customId;

    const variants = {
        primary: "accent-primary",
        secondary: "accent-secondary",
        danger: "accent-error"
    }

    return (
        <div className="flex justify-normal gap-4">
            <input
                type="radio"
                id={radioId}
                name={name}
                value={value}
                disabled={disabled}
                className={variants[variant]}
                checked={checked}
                onChange={onChange}
            />

            <label
                htmlFor={radioId}
                className="text-base text-darkGray cursor-pointer"
            >
                {label}
            </label>


        </div>
    )
}

export default RadioInput