import { useId } from "react"
import type { SelectOption } from "../../features/participants/types/participants.types"

type SelectInputProps = {
    id?: string,
    label: string,
    name: string,
    error?: string,
    disabled?: boolean,
    value?: string,
    variant?: "primary" | "secondary" | "danger",
    options: SelectOption[],
    onChange: (evt: React.ChangeEvent<HTMLSelectElement>) => void
    inputRef?: React.RefObject<HTMLSelectElement | null>

}

const SelectInput = ({ inputRef, id, label, name, error, disabled = false, variant = "primary", options, onChange, value }: SelectInputProps) => {

    const customId = useId();
    const selectId = id ?? customId

    const variants = {
        primary: "ring-gray focus:ring-primary",
        secondary: "ring-gray focus:ring-secondary",
        danger: "ring-error focus:ring-error"
    }

    const labelVariants = {
        primary: "peer-focus:text-primary",
        secondary: "peer-focus:text-secondary",
        danger: "peer-focus:text-error"
    }

    return (
        <div className="input-container">
            <select
                ref={inputRef}
                id={selectId}
                name={name}
                disabled={disabled}
                value={value}
                onChange={onChange}
                className={`input-field peer appareance-none ${variants[variant]} ${error ? "ring-error focus:ring-error" : ""}`}
            >
                <option value="" hidden></option>

                {options.map((option) => (
                    <option key={option.value} value={option.value}>
                        {option.label}
                    </option>
                ))}
            </select>

            <label
                htmlFor={selectId}
                className={`
                    input-label
                    ${!value ? "top-2 scale-100 text-gray-500" : "-top-3 scale-75"}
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
                <span className="text-xs text-error mt-1 block ml-1">
                    {error}
                </span>
            )}
        </div>
    )
}

export default SelectInput