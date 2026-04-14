type ToastProps = {
    message: string,
    onClose: () => void,
    variant: "primary" | "secondary" | "danger" | "success"
}


const Toast = ({ variant = "success", message, onClose }: ToastProps) => {

    const variants = {
        primary: "ring-primaryDark bg-primary text-background",
        secondary: "ring-secondaryDark bg-secondary text-background",
        success: "ring-success bg-successSoft",
        danger: "ring-error bg-errorSoft"

    }


    return (
        <div className="toast-container">
            <div className={`toast ${variants[variant]} custom-toast `} role="alert" aria-labelledby="toast-message">
                <div id="toast-message" className="flex p-4">
                    {message}
                    <div className="ms-auto">
                        <button type="button" onClick={onClose} className="shrink-0 flex justify-center items-center size-5 text-foreground-inverse opacity-50 hover:opacity-100 focus:outline-hidden" aria-label="Close">
                            <span className="sr-only">Close</span>
                            <svg className="shrink-0 size-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18" /><path d="m6 6 12 12" /></svg>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Toast