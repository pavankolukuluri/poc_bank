import type { ActionType } from "../storeTypes";

export const setTemp = (temp: number): ActionType => {
    return {
        type: 'SET_TEMP',
        payload: temp,
    };
}
