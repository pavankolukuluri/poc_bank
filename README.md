# poc_bank

A bank transfer application built with React, TypeScript, and Vite.

## Getting started

```sh
npm install
npm run dev
```

## Available scripts

- `npm run dev` starts the Vite development server.
- `npm run build` type-checks the project and creates a production build in `dist/`.
- `npm run preview` serves the production build locally.
- `npm run lint` runs Oxlint.


2. Folder structure
src/store/
├── account/
│   ├── types.ts
│   ├── actions.ts
│   └── reducer.ts
├── hooks.ts
└── index.ts
3. Account slice

src/store/account/types.ts

ts
export const DEPOSIT = 'account/deposit' as const;
export const WITHDRAW = 'account/withdraw' as const;

src/store/account/actions.ts

ts
import { DEPOSIT, WITHDRAW } from './types';

export const deposit = (amount: number) =>
  ({ type: DEPOSIT, payload: amount }) as const;

export const withdraw = (amount: number) =>
  ({ type: WITHDRAW, payload: amount }) as const;

export type AccountAction =
  | ReturnType<typeof deposit>
  | ReturnType<typeof withdraw>;

src/store/account/reducer.ts

ts
import type { AccountAction } from './actions';
import { DEPOSIT, WITHDRAW } from './types';

export interface AccountState {
  balance: number;
}

const initialState: AccountState = { balance: 0 };

export function accountReducer(
  state: AccountState = initialState,
  action: AccountAction,
): AccountState {
  switch (action.type) {
    case DEPOSIT:
      return { ...state, balance: state.balance + action.payload };
    case WITHDRAW:
      return state.balance >= action.payload
        ? { ...state, balance: state.balance - action.payload }
        : state; // ignore overdraft
    default:
      return state;
  }
}
4. Store

src/store/index.ts

ts
import { combineReducers, legacy_createStore as createStore } from 'redux';
import { accountReducer } from './account/reducer';

const rootReducer = combineReducers({
  account: accountReducer,
});

export const store = createStore(rootReducer);

export type RootState = ReturnType<typeof rootReducer>;
export type AppDispatch = typeof store.dispatch;

legacy_createStore is the same function as createStore. Redux 5 only marks the createStore name as deprecated (it is purely a visual strikethrough), and the alias avoids that.

5. Typed hooks

src/store/hooks.ts

ts
import { useDispatch, useSelector } from 'react-redux';
import type { AppDispatch, RootState } from './index';

export const useAppDispatch = useDispatch.withTypes<AppDispatch>();
export const useAppSelector = useSelector.withTypes<RootState>();
6. Provide the store

src/main.tsx

tsx
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { Provider } from 'react-redux';
import { store } from './store';
import App from './App';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Provider store={store}>
      <App />
    </Provider>
  </StrictMode>,
);
7. Use it in a component
tsx
import { useAppDispatch, useAppSelector } from './store/hooks';
import { deposit, withdraw } from './store/account/actions';

export default function App() {
  const balance = useAppSelector((s) => s.account.balance);
  const dispatch = useAppDispatch();

  return (
    <div>
      <h1>Balance: {balance}</h1>
      <button onClick={() => dispatch(deposit(100))}>Deposit 100</button>
      <button onClick={() => dispatch(withdraw(50))}>Withdraw 50</button>
    </div>
  );
}
Optional extras

Async actions (thunk). Plain Redux has no async support built in, so add middleware:

bash
npm i redux-thunk
ts
import { applyMiddleware, combineReducers, legacy_createStore as createStore } from 'redux';
import { thunk } from 'redux-thunk';

export const store = createStore(rootReducer, applyMiddleware(thunk));

Then AppDispatch automatically includes thunk typing, and dispatch(async (dispatch) => { ... }) works.

Redux DevTools.

bash
npm i @redux-devtools/extension
ts
import { composeWithDevTools } from '@redux-devtools/extension';

export const store = createStore(rootReducer, composeWithDevTools(applyMiddleware(thunk)));

If you have verbatimModuleSyntax on in your tsconfig (the Vite template default), the import type lines above are required, not just style.
