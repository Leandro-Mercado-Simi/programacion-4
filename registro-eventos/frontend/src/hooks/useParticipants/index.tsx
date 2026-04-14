import { useContext } from 'react'
import ParticipantsContext from '../../context/ParticipantsContext'
import useApi from '../useApi'
import type { CreateUser, User } from '../../types/user.types'

interface ApiResponse<T> {
    response: string;
    error: boolean;
    message: string;
    data: T;
}

const useParticipants = () => {

    const context = useContext(ParticipantsContext)
    if (!context) throw new Error("useParticipants debe usarse dentro del provider")

    const { participants, setParticipants } = context

    const { loading, error, execute } = useApi<ApiResponse<User[]>>()

    const addParticipant = async (newUser: CreateUser) => {
        await execute({
            method: "POST",
            url: "/participantes",
            data: newUser
        });

        await getParticipants()
    }

    const deleteParticipant = async (id: number) => {
        await execute({
            method: "DELETE",
            url: `/participantes/${id}`
        })

        await getParticipants()
    }

    const getParticipants = async () => {
        const data = await execute({
            method: "GET",
            url: "/participantes"
        })

        if (data) setParticipants(data.data)
    }

    return {
        participants,
        loading,
        error,
        onAdd: addParticipant,
        onDelete: deleteParticipant,
        getAll: getParticipants
    }
}

export default useParticipants