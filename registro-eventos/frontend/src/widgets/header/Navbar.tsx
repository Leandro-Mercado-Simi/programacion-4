import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ROUTES } from "../../shared/constants/routes";
import useAuth from "../../features/auth/hooks/useAuth";

const Navbar = () => {

    const [open, setOpen] = useState<boolean>(false);
    const { isAuthenticated, user, logout } = useAuth()
    const navigate = useNavigate()

    const isAdmin = user?.role === "Admin"

    const toggleMenu = () => {
        setOpen((prev) => !prev)
    }

    const handleLogout = () => {
        logout()
        setOpen(false)
        navigate(ROUTES.LOGIN)
    }

    return (
        <nav className="nav-bar bg-gradient-to-r from-primary to-secondary text-white">
            <div className="max-w-[2000px] mx-auto px-4 sm:px-8">
                <div className="flex justify-between h-24 items-center">
                    <div className="text-2xl sm:text-3xl font-light">
                        <Link to={ROUTES.HOME}>TECHNO</Link>
                    </div>

                    <div className="hidden md:flex space-x-16 text-xs tracking-[0.2em] items-center">
                        {isAdmin && (
                            <Link to={ROUTES.NEW} className="text-base hover-line-center">Formulario</Link>
                        )}
                        {isAuthenticated && (
                            <Link to={ROUTES.ALL} className="text-base hover-line-center">Participantes</Link>
                        )}
                        {isAuthenticated
                            ? <button onClick={handleLogout} className="text-base hover-line-center">Cerrar sesión</button>
                            : <Link to={ROUTES.LOGIN} className="text-base hover-line-center">Iniciar sesión</Link>
                        }
                    </div>

                    <button className="md:hidden w-8 h-8 flex flex-col justify-center space-y-2" onClick={toggleMenu} aria-label="Toggle menu">
                        <span className={`w-full h-[1px] bg-white transform transition-all duration-300 ${open ? 'rotate-45 translate-y-[5px]' : ''}`}></span>
                        <span className={`w-full h-[1px] bg-white transform transition-all duration-300 ${open ? '-rotate-45 -translate-y-[4px]' : ''}`}></span>
                    </button>
                </div>
            </div>

            <div className={`md:hidden overflow-hidden transition-all duration-300 ${open ? 'max-h-60' : 'max-h-0'}`}>
                <div className="flex flex-col items-center gap-6 py-6 text-base tracking-[0.2em]">
                    {isAdmin && (
                        <Link to={ROUTES.NEW} onClick={() => setOpen(false)}>Formulario</Link>
                    )}
                    {isAuthenticated && (
                        <Link to={ROUTES.ALL} onClick={() => setOpen(false)}>Participantes</Link>
                    )}
                    {isAuthenticated
                        ? <button onClick={handleLogout}>Cerrar sesión</button>
                        : <Link to={ROUTES.LOGIN} onClick={() => setOpen(false)}>Iniciar sesión</Link>
                    }
                </div>
            </div>
        </nav>
    )
}

export default Navbar