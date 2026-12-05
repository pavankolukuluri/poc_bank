import type { ActionType } from "../storeTypes";

export const setUser = (user: any): ActionType => {
    console.log("Setting user to redux:", user);
    return {
        type: 'SET_USER',
        payload: user,
    };
}
