import { createContext, useState } from 'react'
import type { User } from '../../types/user.types';

interface ProviderProps {
    children: React.ReactNode
}

interface ContextType {
    participants: User[],
    setParticipants: React.Dispatch<React.SetStateAction<User[]>>
}

const ParticipantsContext = createContext<ContextType | null>(null);

const ParticipantsContextProvider = ({ children }: ProviderProps) => {

    const [participants, setParticipants] = useState<User[]>([])

    const data = {
        participants,
        setParticipants
    }

    return (<ParticipantsContext.Provider value={data}>{children}</ParticipantsContext.Provider>)
}

export { ParticipantsContextProvider }

export default ParticipantsContext