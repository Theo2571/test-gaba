import { apiGet } from './client'
import type { UsersResponse } from '../types/user'
import { USERS_PAGE_SIZE } from '../constants'

export interface FetchUsersParams {
  limit?: number
  skip: number
}

export async function fetchUsers(params: FetchUsersParams): Promise<UsersResponse> {
  const { limit = USERS_PAGE_SIZE, skip } = params
  return apiGet<UsersResponse>('/users', { limit, skip })
}

export interface SearchUsersParams {
  q: string
  limit?: number
  skip?: number
}

export async function searchUsers(params: SearchUsersParams): Promise<UsersResponse> {
  const { q, limit = USERS_PAGE_SIZE, skip = 0 } = params
  return apiGet<UsersResponse>('/users/search', { q, limit, skip })
}
