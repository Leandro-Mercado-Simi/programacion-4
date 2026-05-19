import { useContext } from "react"
import AuthContext from "../context/auth.context"
import api from "../../../shared/api/axiosConfig";
import type { AuthUser, LoginCredentials, Role } from "../types/auth.types";
import { jwtDecode } from "jwt-decode";

export interface DecodedToken {
    id: number;
    username: string;
    role: Role;
    iat: number;
    exp: number;
}

export const getUserFromToken = (token: string): AuthUser | null => {
    try {
        const decoded = jwtDecode<DecodedToken>(token);
        const isExpired = decoded.exp * 1000 < Date.now();
        if (isExpired) return null;
        return { id: decoded.id, username: decoded.username, role: decoded.role };
    } catch {
        return null;
    }
}

const useAuth = () => {

    const context = useContext(AuthContext)
    if (!context) throw new Error("useAuth debe utilizarse dentro del AuthContextProvider")

    const { user, token, setUser, setToken } = context

    const login = async (credentials: LoginCredentials): Promise<void> => {
        const response = await api.post("/auth/login", credentials)
        const newToken = response.data.data.token;

        const userData = getUserFromToken(newToken)
        if (!userData) throw new Error("Token inválido recibido desde el servidor")

        localStorage.setItem("auth_token", newToken)
        setToken(newToken)
        setUser(userData)
    }

    const logout = () => {
        localStorage.removeItem("auth_token")
        setToken(null)
        setUser(null)
    }


    return {
        isAuthenticated: !!user,
        user,
        token,
        login,
        logout,
    }
}

export default useAuth