import { useState } from "react";
import { Link } from "react-router-dom";

const Navbar = () => {

    const [open, setOpen] = useState<boolean>(false);

    const toggleMenu = () => {
        setOpen((prev) => !prev)
        console.log(open)
    }

    return (
        <nav className="nav-bar bg-gradient-to-r from-primary to-secondary text-white">
            <div className="max-w-[2000px] mx-auto px-4 sm:px-8">
                <div className="flex justify-between h-24 items-center">
                    <div className="text-2xl sm:text-3xl font-light ">
                        <Link to={"/"}>TECHNO</Link>
                    </div>
                    <div className="hidden md:flex space-x-16 text-xs tracking-[0.2em]">
                        <Link to={"/nuevo"} className=" text-base hover-line-center hover:text-">Formulario</Link>
                        <Link to={"/participantes"} className=" text-base hover-line-center hover:text-">Participantes</Link>
                    </div>
                    <button className="md:hidden w-8 h-8 flex flex-col justify-center space-y-2" onClick={toggleMenu} aria-label="Toggle menu">
                        <span className={`w-full h-[1px] bg-white transform transition-all duration-300 ${open ? 'rotate-45 translate-y-[5px]' : ''}`}></span>
                        <span className={`w-full h-[1px] bg-white transform transition-all duration-300 ${open ? '-rotate-45 -translate-y-[4px]' : ''}`}></span>
                    </button>
                </div>
            </div>

            <div className={`md:hidden overflow-hidden transition-all duration-300 ${open ? 'max-h-40' : 'max-h-0'}`}>
                <div className="flex flex-col items-center gap-6 py-6 text-base tracking-[0.2em]">
                    <Link to={"/nuevo"} onClick={() => setOpen(false)}>Formulario</Link>
                    <Link to={"/participantes"} onClick={() => setOpen(false)}>Participantes</Link>
                </div>
            </div>
        </nav>
    )
}

export default Navbar