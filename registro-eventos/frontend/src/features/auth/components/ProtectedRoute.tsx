import { Navigate, Outlet } from "react-router-dom"
import useAuth from "../hooks/useAuth"
import type { Role } from "../types/auth.types"
import { ROUTES } from '../../../shared/constants/routes';

interface ProtectedRouteProps {
    requiredRole?: Role
}

const ProtectedRoute = ({ requiredRole }: ProtectedRouteProps) => {

    const { isAuthenticated, user } = useAuth()

    if (!isAuthenticated) {
        console.log("Entra acá")
        return <Navigate to={ROUTES.LOGIN} replace />
    }

    if (requiredRole && user?.role !== requiredRole) {
        console.log("Pasa por acá", user?.role)
        return <Navigate to={ROUTES.LOGIN} replace />
    }

    return <Outlet />
}

export default ProtectedRoute