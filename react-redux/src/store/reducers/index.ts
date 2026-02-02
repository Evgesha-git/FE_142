import { combineReducers } from 'redux'
import { cashReducer } from './cashReducer'
import { userReducer } from './usersReducer'

export const rootReducer = combineReducers({
  cash: cashReducer,
  users: userReducer
})

export type RootState = ReturnType<typeof rootReducer>