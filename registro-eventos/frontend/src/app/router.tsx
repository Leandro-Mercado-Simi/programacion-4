import { createBrowserRouter, Navigate } from 'react-router-dom'
import MainLayout from './layouts/MainLayout'
import { ROUTES } from '../shared/constants/routes'
import LoginPage from '../pages/LoginPage'
import ProtectedRoute from '../features/auth/components/ProtectedRoute'
import HomePage from '../pages/HomePage'
import ParticipantsPage from '../pages/ParticipantsPage'
import FormPage from '../pages/FormPage'

const router = createBrowserRouter([
    {
        element: <MainLayout />,
        children: [
            {
                path: "*",
                element: <Navigate to={ROUTES.LOGIN} replace />
            },
            {
                path: ROUTES.LOGIN,
                element: <LoginPage />
            },
            {
                path: ROUTES.HOME,
                element: <HomePage />
            },
            {
                element: <ProtectedRoute />,
                children: [
                    {
                        path: ROUTES.ALL,
                        element: <ParticipantsPage />
                    },
                ]
            },
            {
                element: <ProtectedRoute requiredRole='Admin' />,
                children: [
                    {
                        path: ROUTES.NEW,
                        element: <FormPage key={"new"} />
                    },
                    {
                        path: ROUTES.EDIT,
                        element: <FormPage key={"edit"} />
                    }
                ]
            }
        ]
    }
])

export default router