import {configureStore, combineReducers} from '@reduxjs/toolkit';
import {tempReducer} from './temp/tempReducers';

const rootReducer = combineReducers({
  temp: tempReducer,
});

export const store = configureStore({
  reducer: rootReducer,
});

export type RootState = ReturnType<typeof rootReducer>;
export type AppDispatch = typeof store.dispatch;
