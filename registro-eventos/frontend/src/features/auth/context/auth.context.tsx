import { createContext, useState } from "react";
import type { AuthUser } from "../types/auth.types"
import { getUserFromToken } from "../hooks/useAuth";

interface AuthContextProviderProps {
    children: React.ReactNode
}

interface AuthContextType {
    user: AuthUser | null;
    token: string | null;
    setUser: React.Dispatch<React.SetStateAction<AuthUser | null>>;
    setToken: React.Dispatch<React.SetStateAction<string | null>>;
}

const AuthContext = createContext<AuthContextType | null>(null)

const AuthContextProvider = ({ children }: AuthContextProviderProps) => {

    const [token, setToken] = useState<string | null>(() => localStorage.getItem("auth_token"))
    const [user, setUser] = useState(() => {
        const stored = localStorage.getItem("auth_token");
        return stored ? getUserFromToken(stored) : null;
    });

    const data = {
        token,
        setToken,
        user,
        setUser
    }

    return <AuthContext.Provider value={data}>{children}</AuthContext.Provider>

}

export { AuthContextProvider }

export default AuthContext