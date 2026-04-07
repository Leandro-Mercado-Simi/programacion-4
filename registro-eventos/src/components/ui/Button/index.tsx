type CustomButtonProps = {
    children: React.ReactNode;
    variant?: "primary" | "secondary" | "danger"
    size?: "sm" | "md" | "lg"
    disabled?: boolean
    loading?: boolean
    onClick?: React.MouseEventHandler<HTMLButtonElement>;
}

const CustomButton = ({ children, variant = "primary", size = "md", disabled = false, loading = false, onClick }: CustomButtonProps) => {

    const variants = {
        primary: "bg-primary text-white hover:bg-primaryDark",
        secondary: "bg-secondary text-white hover:bg-secondaryDark",
        danger: "bg-error text-white hover:opacity-90"
    }

    const sizes = {
        sm: "text-sm px-3 py-1",
        md: "text-base px-6 py-3",
        lg: "text-lg px-8 py-4"
    }

    return (
        <button className={`btn ${variants[variant]} ${sizes[size]}`} disabled={disabled || loading} onClick={onClick}>
            {loading ? "Cargando..." : children}
        </button>
    )
}

export default CustomButton

