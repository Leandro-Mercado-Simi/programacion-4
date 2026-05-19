import type { ParticipantsState, ParticipantsAction } from "../types/participants.reducer.types"

const ParticipantsReducer = (state: ParticipantsState, action: ParticipantsAction): ParticipantsState => {
    console.log('Acción despachada:', action.type)
    console.log('Estado anterior:', state)

    switch (action.type) {
        case 'SET_PARTICIPANTS':
            return { ...state, participants: action.payload }

        case "UPDATE_PARTICIPANT":
            return {
                ...state,
                participants: state.participants.map(user =>
                    user.id === action.payload.id
                        ? { ...user, ...action.payload.data }
                        : user
                )
            };
        default:
            return state
    }
}

export default ParticipantsReducer