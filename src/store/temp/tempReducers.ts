export const tempReducer = (state = {temp: 0}, action: any) => {
    switch (action.type) {
        case 'SET_TEMP':
            return {
                ...state,
                temp: action.payload,
            };
        default:
            return state;
    }
}