// thunks = async fn that is connected with slice

import { createAsyncThunk } from '@reduxjs/toolkit'
import { createUser, getUserByClerkId } from '../../services/api'

export const fetchAuthUserThunk = createAsyncThunk(
  'auth/fetchAuthUser',
  async (clerkUserId: string, { signal }) => {
    const data = await getUserByClerkId(clerkUserId, signal)
    return data[0] || null  // [{ id: number, clerkUserId: string, email: string, role: string, permissions: string[] }]
  }
)

export const createUserThunk = createAsyncThunk(
  'auth/createUser',
  async (data: { clerkUserId: string, email: string }) => {
    // console.log('createUserThunk triggered');
    
    const newUser = await createUser(data)  // { id: number, clerkUserId: string, email: string, role: string, permissions: string[] }

    // if(newUser){
    //   console.log('User data stored');
    //   console.log(newUser.email, newUser.role);
    //   console.log('Keys of newUser',Object.keys(newUser));
    // }

    return newUser
  }
)

// createAsyncThunk(key: string, fn: async () => {}, options:any) //key should be unique
