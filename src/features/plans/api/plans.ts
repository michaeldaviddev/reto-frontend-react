import axios from 'axios'
import { PLANS_API } from '../../../config/env'

export type ApiPlan = {
  name: string
  price: number
  description: string[]
  age: number
}

export async function fetchPlans(): Promise<ApiPlan[]> {
  const { data } = await axios.get<{ list: ApiPlan[] }>(PLANS_API)
  return data.list
}
