import { useState } from "react"
import type { User } from "../../types/user.types"
import UserCard from "../../components/ui/Card"
import FilterBar from "../FilterBar"

type ParticipantsProps = {
    users: User[]
}

const ParticipantsGrid = ({ users }: ParticipantsProps) => {

    const [usersList, setUsersList] = useState<User[]>(users)
    const [currentPage, setCurrentPage] = useState(1);
    const [filters, setFilters] = useState({
        nombre: "",
        modalidad: "Todas",
        nivel: "Todos"
    })

    const filteredUsers = usersList.filter((user) => {
        const filteredByName = user.nombre.toLowerCase().includes(filters.nombre.toLowerCase());

        const filteredByMod = filters.modalidad === "Todas" ? true : user.modalidad === filters.modalidad;

        const filteredByLevel = filters.nivel === "Todos" ? true : user.nivel === filters.nivel

        return filteredByName && filteredByMod && filteredByLevel
    })

    const usersPerPage = 8;

    const indexLastUser = currentPage * usersPerPage;
    const indexFirstUser = indexLastUser - usersPerPage;

    const currentUsers = filteredUsers.slice(indexFirstUser, indexLastUser)

    const totalPages = Math.ceil(filteredUsers.length / usersPerPage)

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
        setUsersList((prev) => prev.filter(user => user.id !== id))
        setCurrentPage(1);
    }


    return (
        <div>
            <h2 className="mb-2 pt-4 flex justify-center align-center font-bold text-4xl text-white">Participantes</h2>
            <h6 className="mb-4 flex justify-center align-center font-normal text-white">Cantidad actual de participantes:  {usersList.length} </h6>

            <div className="space-y-8">
                <div className="w-full mt-2">
                    <FilterBar filters={filters} onChange={handleFilterChange} setFilters={setFilters} />
                </div>

                <div className="my-8 grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 min-h-[500px]">
                    {currentUsers.map((user) => (
                        <UserCard user={user} key={user.id} deleteParticipant={deleteParticipant} />
                    ))}
                </div>
            </div>

            <div className="w-full flex justify-center mt-6 px-4 gap-2" >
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

            </div>

        </div>
    )
}

export default ParticipantsGrid
