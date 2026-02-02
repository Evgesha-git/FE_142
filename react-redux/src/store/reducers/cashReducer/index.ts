type InitialState = {
  cash: number
}

const initialState: InitialState = {
  cash: 5
}

export enum CashActionType {
  ADD_CASH = 'ADD_CASH',
  GET_CASH = 'GET_CASH'
}

type AddCash = {
  type: CashActionType.ADD_CASH,
  payload: number
}

type GetCash = {
  type: CashActionType.GET_CASH,
  payload: number
}

export type ActionType = AddCash | GetCash

export const cashReducer = (state: InitialState = initialState, action: ActionType): InitialState => {
  switch (action.type) {
    case CashActionType.ADD_CASH:
      return { ...state, cash: state.cash + action.payload }
    case CashActionType.GET_CASH:
      return { ...state, cash: state.cash - action.payload }
    default:
      return state
  }
}