import { useState } from "react";
import { useNavigate } from "react-router-dom";
import useAuth from "../features/auth/hooks/useAuth";
import type { LoginCredentials } from "../features/auth/types/auth.types";
import CustomInput from "../shared/ui/CustomInput";
import CustomButton from "../shared/ui/Button";
import { ROUTES } from "../shared/constants/routes";

const LoginPage = () => {
    const { login } = useAuth();
    const navigate = useNavigate();

    const [credentials, setCredentials] = useState<LoginCredentials>({
        username: "",
        password: "",
    });
    const [errors, setErrors] = useState({
        username: '',
        password: ''
    });

    const [loading, setLoading] = useState(false);

    const handleChange = (evt: React.ChangeEvent<HTMLInputElement>) => {

        const { name, value } = evt.target;

        setCredentials(prev => ({
            ...prev,
            [name]: value
        }));

        setErrors(prev => ({
            ...prev,
            [name]: validateFields(name, value)
        }))
    };

    const handleSubmit = async (e: React.SyntheticEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            await login(credentials);
            navigate(ROUTES.HOME);
        } catch {
            validateForm()
        } finally {
            setLoading(false);
        }
    };

    const validateFields = (name: string, value: string) => {
        if (typeof value === 'string' && !value.trim()) return "Campo obligatorio"
    }

    const validateForm = () => {
        const newErrors: typeof errors = {
            username: validateFields("username", credentials.username) as string,
            password: validateFields("password", credentials.password) as string
        }
        setErrors(newErrors)
        return Object.values(newErrors).every((err) => err === "")
    }

    return (
        <div className="page-component-container flex-1 flex justify-center items-center py-8" >
            <div className="bg-background rounded-md shadow-lg min-h-72 px-6 py-6" >
                <div className="text-center mb-3">
                    <h2 className="block text-2xl font-bold">Iniciar sesión</h2>
                </div>

                <div className="mt-2">
                    <form onSubmit={handleSubmit} className="grid gap-y-6">
                        <CustomInput
                            id="username"
                            name="username"
                            label="Username"
                            type="text"
                            value={credentials.username}
                            onChange={handleChange}
                            error={errors.username}
                            required
                        />

                        <CustomInput
                            id="password"
                            name="password"
                            type="password"
                            label="Password"
                            value={credentials.password}
                            onChange={handleChange}
                            error={errors.password}
                            required
                        />

                        <CustomButton disabled={loading} onClick={handleSubmit} >
                            {loading ? "Ingresando..." : "Ingresar"}
                        </CustomButton>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default LoginPage;