import { Dispatch } from 'redux'
import { ActionType, CashActionType } from '../../reducers/cashReducer'

export const addCash = () => {
  return (dispatch: Dispatch<ActionType>) => {
    dispatch({type: CashActionType.ADD_CASH, payload: 1})
  }
}

export const getCash = () => {
  return (dispatch: Dispatch<ActionType>) => {
    dispatch({type: CashActionType.GET_CASH, payload: 1})
  }
}