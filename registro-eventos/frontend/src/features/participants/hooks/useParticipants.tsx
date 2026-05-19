import { useContext } from 'react'
import ParticipantsContext from '../context/participants.context'
import useApi from '../../../shared/api/useApi'
import type { CreateUser, UpdateUserData, User } from '../types/participants.types'

interface ApiResponse<T> {
    response: string;
    error: boolean;
    message: string;
    data: T;
}

const useParticipants = () => {

    const context = useContext(ParticipantsContext)
    if (!context) throw new Error("useParticipants debe usarse dentro del provider")

    const { state, dispatch } = context

    const { loading, error, execute } = useApi<ApiResponse<User[]>>()
    const { execute: executeSinge } = useApi<ApiResponse<User>>()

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

    const getById = async (id: number) => {
        const data = await executeSinge({
            method: "GET",
            url: `/participantes/${id}`
        })

        return data ? data.data : null
    }

    return {
        participants: state.participants,
        loading,
        error,
        onAdd: addParticipant,
        onDelete: deleteParticipant,
        onUpdate: updateParticipant,
        getAll: getParticipants,
        getById
    }
}

export default useParticipants