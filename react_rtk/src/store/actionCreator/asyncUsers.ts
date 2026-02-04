import { createAsyncThunk } from '@reduxjs/toolkit'

export const fetchUserData = createAsyncThunk(
  'users/fetchUsersData',
  async () => {
    const responce = await fetch('https://jsonplaceholder.typicode.com/users')
    return await responce.json()
  }
)