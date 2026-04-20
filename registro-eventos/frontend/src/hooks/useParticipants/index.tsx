import { useContext } from 'react'
import ParticipantsContext from '../../context/ParticipantsContext'
import useApi from '../useApi'
import type { CreateUser, UpdateUserData, User } from '../../types/user.types'

interface ApiResponse<T> {
    response: string;
    error: boolean;
    message: string;
    data: T;
}

/* interface ApiResponseSingle {
    response: string,
    error: boolean,
    message: string,
    data: User
} */

const useParticipants = () => {

    const context = useContext(ParticipantsContext)
    if (!context) throw new Error("useParticipants debe usarse dentro del provider")

    const { state, dispatch } = context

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

        if (data) dispatch({ type: 'SET_PARTICIPANTS', payload: data.data })
    }

    const updateParticipant = async (id: number, updatedData: UpdateUserData) => {
        dispatch({
            type: 'UPDATE_PARTICIPANT',
            payload: { id, data: updatedData }
        })

        await execute({
            method: "PATCH",
            url: `/participantes/${id}`,
            data: updatedData
        })
    }

    return {
        participants: state.participants,
        loading,
        error,
        onAdd: addParticipant,
        onDelete: deleteParticipant,
        onUpdate: updateParticipant,
        getAll: getParticipants
    }
}

export default useParticipants