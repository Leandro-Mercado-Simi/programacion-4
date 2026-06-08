import type { SelectOption } from "../../features/participants/types/participants.types"
import TextInput from "./TextInput"
import SelectInput from "./SelectInput"
import RadioInput from "./RadioInput"
import CheckboxInput from "./CheckboxInput"

type InputBaseProps = {
    id?: string,
    label: string,
    name: string,
    value?: string | number,
    error?: string,
    disabled?: boolean,
    required?: boolean,
    variant?: "primary" | "secondary" | "danger",
}

type TextInputProps = InputBaseProps & {
    type: "text" | "email" | "number" | "password"
    onChange: (evt: React.ChangeEvent<HTMLInputElement>) => void
    inputRef?: React.RefObject<HTMLInputElement | null>
}

type SelectInputProps = InputBaseProps & {
    type: "select",
    options: SelectOption[],
    value: string,
    onChange: (evt: React.ChangeEvent<HTMLSelectElement>) => void
    inputRef?: React.RefObject<HTMLSelectElement | null>
}

type RadioInputProps = InputBaseProps & {
    type: "radio",
    value: string,
    checked: boolean;
    onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

type CheckboxInputProps = InputBaseProps & {
    type: "checkbox",
    checked: boolean,
    value: string,
    onChange: (evt: React.ChangeEvent<HTMLInputElement>) => void
}

type CustomInputProps = TextInputProps | SelectInputProps | RadioInputProps | CheckboxInputProps


const CustomInput = (props: CustomInputProps) => {
    switch (props.type) {
        case "text":
        case "email":
        case "number":
        case "password":
            return <TextInput {...props} />
        case "select":
            return <SelectInput {...props} />

        case "radio":
            return <RadioInput {...props} />

        case "checkbox":
            return <CheckboxInput {...props} />

        default:
            return null
    }
}

export default CustomInput