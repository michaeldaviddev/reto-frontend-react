import axios from 'axios'
import { USER_API } from '../../../config/env'
import type { UserData } from '../../../types/user'

export async function fetchUserData(): Promise<UserData> {
  try {
    const { data } = await axios.get<UserData>(USER_API)
    return data
  } catch {
    return { name: 'Rocío', lastName: '', birthDay: '' }
  }
}
