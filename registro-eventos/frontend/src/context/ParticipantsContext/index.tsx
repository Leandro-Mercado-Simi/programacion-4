import { createContext, useReducer } from 'react'
import ParticipantsReducer from '../../reducers/ParticipantsReducer';
import { initialState, type ParticipantsAction, type ParticipantsState } from '../../types/reducer.types';

interface ProviderProps {
    children: React.ReactNode
}

interface ContextType {
    state: ParticipantsState,
    dispatch: React.Dispatch<ParticipantsAction>
}

const ParticipantsContext = createContext<ContextType | null>(null);

const ParticipantsContextProvider = ({ children }: ProviderProps) => {

    const [state, dispatch] = useReducer(ParticipantsReducer, initialState)

    const data = {
        state,
        dispatch
    }

    return (<ParticipantsContext.Provider value={data}>{children}</ParticipantsContext.Provider>)
}

export { ParticipantsContextProvider }

export default ParticipantsContext