import { useNavigate } from "react-router-dom"
import headerBG from "../../../assets/headerBG.jpg"
import CustomButton from "../Button"

const Header = () => {

    const navigate = useNavigate();

    return (
        <header className="relative h-screen flex items-center justify-center text-center header"  >
            <section className="absolute inset-0">
                <img
                    src={headerBG}
                    className="w-full h-full object-cover"
                />
            </section>

            <div className="absolute inset-0 bg-gradient-to-t from-indigo-800/60 via-violet-950/60 to-indigo-950/80 opacity-95 " />

            <div className="relative z-10 text-white px-6">
                <h1 className="text-4xl md:text-6xl font-bold mb-4">
                    Evento Tecnológico
                </h1>
                <p className="text-lg md:text-xl mb-6">
                    Innovación en movimiento
                </p>

                <CustomButton variant="primary" onClick={() => navigate("/nuevo")}>
                    Inscribirme
                </CustomButton>
            </div>

        </header>
    )
}

export default Header