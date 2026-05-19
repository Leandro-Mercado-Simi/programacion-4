import useAuth from "../../features/auth/hooks/useAuth";
import type { User } from "../../features/participants/types/participants.types"
import profile from '../assets/usuario.png'
import CustomButton from "./Button";
import { useNavigate } from "react-router-dom";

type UserCardProps = {
  participant: User;
  deleteParticipant: (id: number) => void;
}

const UserCard = ({ participant, deleteParticipant }: UserCardProps) => {

  const { user } = useAuth()

  const isAdmin = user?.role === "Admin"

  const navigate = useNavigate()

  const levelStyles = {
    Principiante: "bg-green-100 text-green-700",
    Intermedio: "bg-yellow-100 text-yellow-700",
    Avanzado: "bg-red-100 text-red-700"
  }

  return (
    <div className="bg-violet-100 border rounded-xl shadow-md overflow-hidden flex flex-col h-full w-full max-w-[400px] max-h-[480px] mx-auto hover:scale-105 transition-transform duration-200">
      <div className="w-full aspect-[16/9] overflow-hidden">
        <img
          src={profile}
          alt="profile"
          className="w-full h-full object-cover"
        />
      </div>
      <div className="p-4 flex flex-col flex-grow">
        <h2 className="text-lg font-bold text-primary">{participant.nombre}</h2>

        <p className="mt-1 text-sm">País: {participant.pais}</p>
        <p className="mt-1 text-sm">Modalidad: {participant.modalidad}</p>
        <p className={`mt-1 text-sm py-1 rounded-md w-fit ${levelStyles[participant.nivel]}`}>Nivel: {participant.nivel}</p>

        <div className="mt-4">
          <p className="font-semibold text-sm text-secondary">Tecnologías:</p>

          <div className="flex flex-wrap gap-1 mt-1 justify-start">
            {participant.tecnologias.map((tech) => (
              <span
                key={tech}
                className="text-xs font-bold bg-gray-200 px-2 py-1 rounded-md"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
      {
        isAdmin && (
          <div className="flex justify-center align-middle pb-2">
            <CustomButton size="sm" variant="danger" onClick={() => deleteParticipant(participant.id)}>Eliminar</CustomButton>
            <CustomButton size="sm" variant="secondary" onClick={() => navigate(`/editar/${participant.id}`)}>Editar</CustomButton>
          </div>
        )
      }
    </div >
  )
}

export default UserCard