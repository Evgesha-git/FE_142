import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import { fetchUserData } from '../actionCreator/asyncUsers'

type Company = {
  name: string,
  catchPhrase: string,
  bs: string
}

type Geo = {
  lat: number,
  lng: number
}


type Address = {
  street: string,
  suite: string,
  city: string,
  zipcode: string,
  geo: Geo
}

export type User = {
  id: number | string,
  name: string,
  username?: string,
  email?: string,
  address?: Address,
  phone?: string,
  website?: string,
  company?: Company
}

type UserState = {
  users: User[]
  loading: boolean
  error: string | null
}

const initialState: UserState = {
  users: [],
  loading: false,
  error: null
}

export const userSlice = createSlice({
  name: 'users',
  initialState,
  reducers: {
    setLoading(state) {
      state.loading = true
    },
    setError(state, action: PayloadAction<string>) {
      state.loading = false
      state.error = action.payload
    },
    setUser(state, action: PayloadAction<User>) {
      if (state.users.length) {
        state.users = [...state.users, action.payload]
      } else {
        state.users = [action.payload]
      }
    },
    setUsers(state, action: PayloadAction<User[]>) {
      state.loading = false
      state.users = action.payload
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchUserData.pending, (state) => {
        state.loading = true
      })
      .addCase(fetchUserData.fulfilled, (state, action) => {
        state.loading = false
        state.users = action.payload
      })
      .addCase(fetchUserData.rejected, (state, action) => {
        state.loading = false
        if (action.error instanceof Error) {
          state.error = action.error.message
        }
      })
  }
})

const userReducer = userSlice.reducer
export default userReducer