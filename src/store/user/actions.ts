import type { ActionType } from "../storeTypes";

export const setUser = (user: any): ActionType => {
    return {
        type: 'SET_USER',
        payload: user,
    };
}
