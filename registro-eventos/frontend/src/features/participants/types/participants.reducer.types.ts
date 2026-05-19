import type { User } from "./participants.types";

export type ParticipantsAction =
  | { type: "GET_PARTICIPANTS"; payload: User[] }
  | { type: "ADD_PARTICIPANT"; payload: User }
  | { type: "DELETE_PARTICIPANT"; payload: number }
  | { type: "RESET_PARTICIPANTS"; payload: User[] }
  | { type: "SET_PARTICIPANTS"; payload: User[] }
  | { type: "UPDATE_PARTICIPANT"; payload: { id: number; data: Partial<User> } };

export interface ParticipantsState {
  participants: User[];
}

export const initialState: ParticipantsState = {
  participants: [],
};
