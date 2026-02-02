import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { Provider } from 'react-redux'
import { store } from './store/index.ts'

// type InitialState = {
//   cash: number
// }

// const initialState: InitialState = {
//   cash: 5
// }

// export enum CashActionType {
//   ADD_CASH = 'ADD_CASH',
//   GET_CASH = 'GET_CASH'
// }

// type AddCash = {
//   type: CashActionType.ADD_CASH,
//   payload: number
// }

// type GetCash = {
//   type: CashActionType.GET_CASH,
//   payload: number
// }

// type ActionType = AddCash | GetCash

// //action = {type, payload}

// const cashReducer = (state: InitialState = initialState, action: ActionType): InitialState => {
//   switch (action.type) {
//     case CashActionType.ADD_CASH:
//       return { ...state, cash: state.cash + action.payload }
//     case CashActionType.GET_CASH:
//       return { ...state, cash: state.cash - action.payload }
//     default:
//       return state
//   }
// }

// const rootReducer = combineReducers({
//   cash: cashReducer
// })

// export type RootState = ReturnType<typeof rootReducer>

// // @ts-ignore
// const store = createStore(rootReducer, composeWithDevTools())

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Provider store={store}>
      <App />
    </Provider>
  </StrictMode>,
)
