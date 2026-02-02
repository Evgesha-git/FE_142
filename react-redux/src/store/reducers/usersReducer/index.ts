interface Company {
  name: string,
  catchPhrase: string,
  bs: string
}

interface Geo {
  lat: number,
  lng: number
}

interface Address {
  street: string,
  suite: string,
  city: string,
  zipcode: string,
  geo: Geo
}

export interface User {
  id: number,
  name: string,
  email: string,
  address: Address,
  phone: string,
  website: string,
  company: Company
}

type UsersState = {
  users: User[]
  loading: boolean
  error: null | string
}

export enum UserActionTypes {
  USER_FETCHING = 'USER_FETCHING',
  USER_SUCCESS = 'USER_SUCCESS',
  USER_ERROR = 'USER_ERROR'
}

type FetchUser = {
  type: UserActionTypes.USER_FETCHING
}

type SuccessUser = {
  type: UserActionTypes.USER_SUCCESS
  payload: User[]
}

type ErrorUser = {
  type: UserActionTypes.USER_ERROR
  payload: string
}

export type UserActions = FetchUser | SuccessUser | ErrorUser

const initialState: UsersState = {
  error: null,
  loading: false,
  users: []
}

export const userReducer = (state: UsersState = initialState, action: UserActions): UsersState => {
  switch (action.type) {
    case UserActionTypes.USER_FETCHING:
      return { ...state, error: null, loading: true }
    case UserActionTypes.USER_SUCCESS:
      return { error: null, loading: false, users: action.payload }
    case UserActionTypes.USER_ERROR:
      return { ...state, error: action.payload, loading: false }
    default:
      return state
  }
}