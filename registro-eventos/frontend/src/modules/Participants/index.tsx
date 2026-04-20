import { useState } from "react"
import UserCard from "../../components/ui/Card"
import FilterBar from "../FilterBar"
import useParticipants from "../../hooks/useParticipants"
import type { User } from "../../types/user.types"

interface ParticipantsGridProps {
    onEdit: (user: User) => void
}

const ParticipantsGrid = ({ onEdit }: ParticipantsGridProps) => {

    const { participants, onDelete } = useParticipants()

    const [currentPage, setCurrentPage] = useState(1);
    const [filters, setFilters] = useState({
        nombre: "",
        modalidad: "Todas",
        nivel: "Todos"
    })

    const filteredUsers = participants.filter((participant) => {
        const filteredByName = participant.nombre.toLowerCase().includes(filters.nombre.toLowerCase());

        const filteredByMod = filters.modalidad === "Todas" ? true : participant.modalidad === filters.modalidad;

        const filteredByLevel = filters.nivel === "Todos" ? true : participant.nivel === filters.nivel

        return filteredByName && filteredByMod && filteredByLevel
    })

    const participantsPerPage = 8;

    const indexLastParticipant = currentPage * participantsPerPage;
    const indexFirtsParticipant = indexLastParticipant - participantsPerPage;

    const currentUsers = filteredUsers.slice(indexFirtsParticipant, indexLastParticipant)

    const totalPages = Math.ceil(filteredUsers.length / participantsPerPage)

    const handleFilterChange = (field: string, value: string) => {
        /* console.log("FILTERED USERS: ", filteredUsers)
        console.log("FIELD: ", field)
        console.log("VALUE: ", value) */
        setFilters((prev) => ({
            ...prev,
            [field]: value,
        }));

        setCurrentPage(1);
    };

    const deleteParticipant = (id: number) => {
        onDelete(id)
        setCurrentPage(1);
    }


    return (
        <div>
            <h2 className="mb-2 pt-4 flex justify-center align-center font-bold text-4xl text-white">Participantes</h2>
            <h6 className="mb-4 flex justify-center align-center font-normal text-white">Cantidad actual de participantes:  {participants.length} </h6>

            <div className="space-y-8">
                <div className="w-full mt-2">
                    <FilterBar filters={filters} onChange={handleFilterChange} setFilters={setFilters} />
                </div>

                {filteredUsers.length > 0 ?
                    (
                        <div className="my-8 grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 min-h-[500px]">
                            {currentUsers.map((user) => (
                                <UserCard user={user} key={user.id} deleteParticipant={deleteParticipant} onEdit={onEdit} />
                            ))}
                        </div>
                    ) : (
                        <div className="min-h-[600px] flex justify-center items-center">
                            <h6 className="mb-4 flex justify-center font-bold text-2xl text-white"> No hay participantes que coincidan con la búsqueda </h6>
                        </div>
                    )
                }
            </div>

            <div className="w-full flex justify-center mt-6 px-4 gap-2" >
                {
                    filteredUsers.length > 0 && (
                        <div className="flex items-center justify-evenly w-full md:max-w-[400px] py-2" >
                            <button
                                onClick={() => setCurrentPage((prev) => prev - 1)}
                                disabled={currentPage === 1}
                                className="border rounded-full p-1 disabled:opacity-50 text-white"
                            >
                                {"<<<"}
                            </button>
                            <p className="text-center text-sm font-semibold text-white">
                                Página {currentPage} de {totalPages}
                            </p>
                            <button
                                onClick={() => setCurrentPage((prev) => prev + 1)}
                                disabled={currentPage === totalPages}
                                className="border rounded-full p-1 disabled:opacity-50 text-white"
                            >
                                {">>>"}
                            </button>
                        </div>
                    )
                }
            </div>
            <p className="text-center text-lightGray text-sm mt-2">
                Mostrando {currentUsers.length} de {filteredUsers.length} participantes
            </p>
        </div>
    )
}

export default ParticipantsGrid
