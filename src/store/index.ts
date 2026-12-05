import {configureStore, combineReducers} from '@reduxjs/toolkit';
import {tempReducer} from './temp/tempReducers';
import { userReducer } from './user/reducer';

const rootReducer = combineReducers({
  temp: tempReducer,
  user: userReducer,
});

export const store = configureStore({
  reducer: rootReducer,
});

export type RootState = ReturnType<typeof rootReducer>;
export type AppDispatch = typeof store.dispatch;
