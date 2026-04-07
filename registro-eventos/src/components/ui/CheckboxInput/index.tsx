type CheckboxInputProps = {
    id: string,
    label: string,
    name: string,
    value: string,
    checked?: boolean,
    disabled?: boolean,
    variant?: "primary" | "secondary" | "danger",
    onChange: (evt: React.ChangeEvent<HTMLInputElement>) => void
}

const CheckboxInput = ({ id, label, name, checked, disabled = false, variant = "primary", value, onChange }: CheckboxInputProps) => {

    const variants = {
        primary: "accent-primary",
        secondary: "accent-secondary",
        danger: "accent-error"
    }

    return (
        <div className="flex items-center gap-2">
            <input
                type="checkbox"
                id={id}
                name={name}
                value={value}
                checked={checked}
                disabled={disabled}
                className={variants[variant]}
                onChange={onChange}
            />

            <label
                htmlFor={id}
                className="text-sm text-darkGray cursor-pointer"
            >
                {label}
            </label>
        </div>
    )
}

export default CheckboxInput