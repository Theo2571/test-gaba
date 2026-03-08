import { useState, useEffect, useCallback } from 'react'
import { fetchUsers, searchUsers } from '../api/users'
import type { User } from '../types/user'
import { USERS_PAGE_SIZE } from '../constants'

export interface UseUsersCatalogOptions {
  searchQuery: string
  skip: number
}

export interface UseUsersCatalogResult {
  users: User[]
  total: number
  loading: boolean
  error: string | null
  retry: () => void
}

export function useUsersCatalog({
  searchQuery,
  skip,
}: UseUsersCatalogOptions): UseUsersCatalogResult {
  const [users, setUsers] = useState<User[]>([])
  const [total, setTotal] = useState(0)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const load = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const query = searchQuery.trim()
      const data = query
        ? await searchUsers({ q: query, limit: USERS_PAGE_SIZE, skip })
        : await fetchUsers({ skip, limit: USERS_PAGE_SIZE })
      setUsers(data.users)
      setTotal(data.total)
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Ошибка загрузки')
      setUsers([])
      setTotal(0)
    } finally {
      setLoading(false)
    }
  }, [searchQuery, skip])

  useEffect(() => {
    load()
  }, [load])

  return { users, total, loading, error, retry: load }
}
