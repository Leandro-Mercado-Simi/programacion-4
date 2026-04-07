import { useState } from "react";

type NavbarProps = {
    scrollToSection: (section: "header" | "form" | "participants") => void;
}

const Navbar = ({ scrollToSection }: NavbarProps) => {

    const [open, setOpen] = useState<boolean>(false);



    const toggleMenu = () => {
        setOpen((prev) => !prev)
        console.log(open)
    }

    return (
        <nav className="nav-bar bg-gradient-to-r from-primary to-secondary text-white">
            <div className="max-w-[2000px] mx-auto px-4 sm:px-8">
                <div className="flex justify-between h-24 items-center">
                    <div className="text-2xl sm:text-3xl font-light "><a onClick={() => scrollToSection("header")}>TECHNO</a></div>
                    <div className="hidden md:flex space-x-16 text-xs tracking-[0.2em]">
                        <a href="#" className=" text-base hover-line-center hover:text-" onClick={() => scrollToSection("form")} >Formulario</a>
                        <a href="#" className=" text-base hover-line-center hover:text-" onClick={() => scrollToSection("participants")}>Participantes</a>
                    </div>
                    <button className="md:hidden w-8 h-8 flex flex-col justify-center space-y-2" onClick={() => toggleMenu()} aria-label="Toggle menu">
                        <span className="w-full h-[1px] bg-indigo-950 transform transition-transform origin-right"></span>
                        <span className="w-full h-[1px] bg-indigo-950 transform transition-transform origin-right"></span>
                    </button>
                </div>
            </div>
        </nav>
    )
}

export default Navbar