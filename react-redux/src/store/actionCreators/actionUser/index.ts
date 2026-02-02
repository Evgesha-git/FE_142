import { Dispatch } from 'redux'
import { User, UserActions, UserActionTypes } from '../../reducers/usersReducer'
import axios from 'axios'

export const getUsers = () => {
  return async (dispatch: Dispatch<UserActions>) => {
    dispatch({ type: UserActionTypes.USER_FETCHING })
    try {
      const responce = await axios.get<User[]>('https://jsonplaceholder.typicode.com/users')
      const users = responce.data
      dispatch({ type: UserActionTypes.USER_SUCCESS, payload: users })
    } catch (error) {
      if (error instanceof Error) {
        dispatch({ type: UserActionTypes.USER_ERROR, payload: error.message })
      }
    }
  }
}